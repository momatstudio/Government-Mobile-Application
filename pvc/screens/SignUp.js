import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  TextInput,
  Platform,
} from "react-native";

import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

import firebase from "firebase";
import { Image } from "react-native";
import ActivityLoader from "../components/ActivityLoader";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function SignUp({ navigation }) {
  const db = firebase.firestore();
  const [isLoading, setIsLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [fullNames, setFullNames] = React.useState("");
  const [surname, setSurname] = React.useState("");

  const [expoPushToken, setExpoPushToken] = React.useState("");

  const onPressSignUp = () => {
    if (fullNames === "") {
      alert("Please enter your full names before proceeding");
    } else if (surname === "") {
      alert("You must enter surname");
    } else if (email === "") {
      alert("You must enter email address");
    } else if (password === "") {
      alert("Please create your new password of at least 6 characters");
    } else if (password.length < 6) {
      alert("Password should be more than 6 characters");
    } else if (confirmPassword === "") {
      alert("Enter Confirm password");
    } else if (password !== confirmPassword) {
      alert("Passwords do not match");
    } else {
      setIsLoading(true);

      registerForPushNotificationsAsync().then((token) =>
        setExpoPushToken(token)
      );

      firebase
        .auth()
        .createUserWithEmailAndPassword(email.trim(), password.trim())
        .then((user) => {
          firebase
            .database()
            .ref("Users/" + firebase.auth().currentUser.uid)
            .update({
              fullNames,
              surname,
              email,
              password,
              token: expoPushToken,
            });
          setIsLoading(false);
          navigation.navigate("DrawerNavigation");
        })
        .catch((error) => {
          setIsLoading(false);
          alert(error.message);
        });
    }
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

  return (
    <ImageBackground
      // source={require("../assets/pvs-bg-image.png")}
      style={styles.bgImage}
    >
      <Image
        source={require("../assets/pvs-logo.png")}
        style={{ width: 250, height: 250 }}
      />
      {isLoading && <ActivityLoader loadingText="Signing up..." />}
      <TextInput
        style={styles.inputStyle}
        onChangeText={setFullNames}
        value={fullNames}
        placeholder="Full Names"
      />

      <TextInput
        style={styles.inputStyle}
        onChangeText={setSurname}
        value={surname}
        placeholder="Surname"
      />

      <TextInput
        style={styles.inputStyle}
        onChangeText={setEmail}
        value={email}
        placeholder="Email"
      />

      <TextInput
        style={styles.inputStyle}
        onChangeText={setPassword}
        value={password}
        placeholder="Password"
        secureTextEntry={true}
      />

      <TextInput
        style={styles.inputStyle}
        onChangeText={setConfirmPassword}
        value={confirmPassword}
        placeholder="Confirm Password"
        secureTextEntry={true}
      />

      <TouchableOpacity onPress={onPressSignUp} style={styles.buttonStyle}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    height: "100%",
    backgroundColor: "white",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonStyle: {
    height: 50,
    width: 250,
    backgroundColor: "#54676e",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    marginTop: 25,
  },
  buttonText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  inputStyle: {
    height: 50,
    width: 300,
    // backgroundColor: "white",
    borderBottomColor: "#54676e",
    borderBottomWidth: 1,
    borderRadius: 5,
    marginTop: 10,
    paddingLeft: 10,
  },
  forgotText: {
    color: "white",
    marginTop: 28,
  },
});
