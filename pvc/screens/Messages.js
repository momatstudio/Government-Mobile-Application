import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import React, { useState, useEffect, useRef } from "react";
import { Text, View, Platform, Linking } from "react-native";
import * as TaskManager from "expo-task-manager";

import firebase from "firebase";
import { ScrollView } from "react-native";
import { TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function Messages() {
  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const [expoPushToken, setExpoPushToken] = useState("");
  const [notification, setNotification] = useState(false);
  const [messages, setMessages] = useState([]);
  const notificationListener = useRef();
  const responseListener = useRef();

  useEffect(() => {
    registerForPushNotificationsAsync().then((token) =>
      setExpoPushToken(token)
    );

    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        db.collection("Notifications/").add({
          title: notification.request.content.title,
          body: notification.request.content.body,
          uid,
        });
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {});

    return () => {
      Notifications.removeNotificationSubscription(
        notificationListener.current
      );
      Notifications.removeNotificationSubscription(responseListener.current);
    };
  }, []);

  // TABBING
  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  React.useEffect(() => {
    if (
      lastNotificationResponse &&
      lastNotificationResponse.notification.request.content.data.url &&
      lastNotificationResponse.actionIdentifier ===
        Notifications.DEFAULT_ACTION_IDENTIFIER
    ) {
      Linking.openURL(
        lastNotificationResponse.notification.request.content.data.url
      );
    }
  }, [lastNotificationResponse]);

  // BACKGROUND
  const BACKGROUND_NOTIFICATION_TASK = "BACKGROUND-NOTIFICATION-TASK";

  TaskManager.defineTask(
    BACKGROUND_NOTIFICATION_TASK,
    ({ data, error, executionInfo }) => {
      console.log("Received a notification in the background!");
    }
  );
  Notifications.registerTaskAsync(BACKGROUND_NOTIFICATION_TASK);

  if (expoPushToken) {
    firebase
      .database()
      .ref("Users/" + firebase.auth().currentUser.uid)
      .update({
        token: expoPushToken,
        merge: true,
      });
  }

  db.collection("Notifications")
    .where("uid", "==", uid)
    .onSnapshot((querySnapshot) => {
      const mess = [];
      querySnapshot.forEach((doc) => {
        const { title, body } = doc.data();
        mess.push({
          id: doc.id,
          title,
          body,
        });
      });
      setMessages(mess);
    });

  return (
    <View style={{ width: "100%", paddingLeft: 20, paddingRight: 20 }}>
      <ScrollView contentContainerStyle={{ width: "100%" }}>
        {messages &&
          messages.map((message, index) => {
            return (
              <View key={index}>
                <TouchableOpacity>
                  <View style={styles.content}>
                    <Text style={styles.title}>{message.title}</Text>
                    <Text style={styles.headline}>{message.body}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
      </ScrollView>
    </View>
  );
}

const sendPushNotification = async (expoPushToken) => {
  // console.log(expoPushToken);
  const message = {
    to: expoPushToken,
    sound: "default",
    title: "Original title",
    body: "And here is the body",
    data: { data: "goes here" },
  };

  await fetch("https://expo.host/--/api/v2/push/send", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Accept-encoding": "gzip, deflate",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(message),
  });
};

const sendNotificationToAllUsers = async () => {
  const users = firebase
    .database()
    .ref("Users/")
    .on("value", (snapshot) => {
      const user = snapshot.val();
      users.map((user) => sendNotification(user.token));
    });
};

async function registerForPushNotificationsAsync() {
  let token;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("default", {
      name: "default",
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#FF231F7C",
    });
  }

  if (Device.isDevice) {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") {
      alert("Failed to get push token for push notification!");
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
  } else {
    alert("Must use physical device for Push Notifications");
  }

  return token;
}

const styles = StyleSheet.create({
  content: {
    marginTop: 7,
    width: "100%",
    // borderBottomWidth: 1,
    // borderBottomColor: "gray",
  },
  title: {
    fontWeight: "700",
    color: "#5b9cd6",
  },
  headline: {
    paddingBottom: 1,
    color: "#3B3B3B",
  },
});
