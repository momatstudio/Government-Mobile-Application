import React, { useState, useEffect } from "react";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "react-native";

import firebase from "firebase";

import Layout from "./Layout";
import { NativeModules } from "react-native";

export default function CustomDrawer(props) {
  const [user, setUser] = useState("");

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    const auth = firebase.auth();
    const db = firebase.database();

    const uid = auth.currentUser.uid;

    try {
      db.ref("Users/" + uid).on("value", (snapshot) => {
        const data = snapshot.val();
        setUser(data);
      });
    } catch (error) {
      alert(error);
    }
  };

  const handleSignOut = () => {
    const auth = firebase.auth();

    auth.signOut().then(function () {
      NativeModules.DevSettings.reload();
    });
  };
  return (
    <Layout>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={{
          backgroundColor: "#11408F",
        }}
        style={{ width: "100%", backgroundColor: "white" }}
      >
        <View style={{ paddingLeft: 20, paddingBottom: 20 }}>
          <Image
            source={require("../assets/pvs-logo.png")}
            style={{
              height: 130,
              width: 130,
              marginBottom: 10,
            }}
          />
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "700" }}>
            {user ? user.fullNames + " " + user.surname : "User"}
          </Text>
        </View>

        <View
          style={{
            flex: 1,
            backgroundColor: "#fff",
            paddingTop: 10,
          }}
        >
          <DrawerItemList {...props} />
        </View>
      </DrawerContentScrollView>
      <View
        style={{
          padding: 20,
          borderTopWidth: 1,
          borderTopColor: "#ccc",
          backgroundColor: "white",
          width: "100%",
        }}
      >
        <TouchableOpacity
          onPress={handleSignOut}
          style={{
            paddingVertical: 15,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "#333",
              fontSize: 15,
              marginLeft: 5,
              fontWeight: "700",
            }}
          >
            Sign Out
          </Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
}
