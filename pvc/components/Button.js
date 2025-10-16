import React from "react";
import { Text } from "react-native";
import { TouchableOpacity } from "react-native";
import { StyleSheet } from "react-native";
import Dimensions from "../utilities/Dimensions";
const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function Button({ title, screen, navigation }) {
  return (
    <TouchableOpacity
      style={styles.buttonStyle}
      onPress={() => navigation.navigate(screen)}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  buttonStyle: {
    // backgroundColor: "#11408F",
    backgroundColor: "#797A80",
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
