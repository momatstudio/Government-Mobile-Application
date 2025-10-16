import React from "react";
import { TouchableOpacity } from "react-native";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet } from "react-native";

import Dimensions from "../utilities/Dimensions";
import { Image } from "react-native";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function MainHeader({ navigation }) {
  console.log(navigation);
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        onPress={() => navigation.openDrawer()}
        style={styles.menuIconHolder}
      >
        <Ionicons name="menu" size={30} color="#0000fe" />
      </TouchableOpacity>
      <Image
        source={require("../assets/pvs-logo.png")}
        style={{
          height: DEVICE_HEIGHT * 0.06,
          width: DEVICE_HEIGHT * 0.06,
          borderRadius: DEVICE_HEIGHT * 0.3,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.5)",
    height: DEVICE_HEIGHT * 0.07,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },
  menuIconHolder: {
    // backgroundColor: "red",
    height: "100%",
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    left: 0,
    position: "absolute",
  },

  buttonStyle: {
    backgroundColor: "#5b9cd6",
    height: DEVICE_HEIGHT * 0.06,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 10,
    elevation: 5,
    shadowOffset: { width: 3, height: 3 },
    shadowColor: "grey",
    shadowOpacity: 1,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});
