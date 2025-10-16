import React from "react";
import { Text, StyleSheet, TouchableOpacity, View } from "react-native";
import LottieView from "lottie-react-native";

import Dimensions from "../utilities/Dimensions";
import genericStyles from "../utilities/Styles";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;


export default function CameraPermisionView({ RequestCameraPermision, title }) {
  return (
    <>
      <LottieView
        source={require("../assets/camera.json")}
        autoPlay
        style={{ height: SCREEN_WIDTH * 0.6, width: SCREEN_WIDTH * 0.6 }}
      />

      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>{title}</Text>
      </View>
      <TouchableOpacity
        style={[
          genericStyles.buttonStyle,
          {
            width: SCREEN_WIDTH * 0.7,
          },
        ]}
        onPress={RequestCameraPermision}
      >
        <Text style={styles.buttonText}>Allow</Text>
      </TouchableOpacity>
    </>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    // backgroundColor: "pink",
    width: "100%",
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titleText: {
    color: "black",
    // fontWeight: "700",
    fontSize: 17,
    textAlign: "center",
    marginVertical: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 20,
  },
});
