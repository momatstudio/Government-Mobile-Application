import React from "react";
import {
  Text,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import Dimensions from "../utilities/Dimensions";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function Header({ navigation, title }) {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backIconHolder}
      >
        {Platform.OS === "android" ? (
          <Ionicons name="arrow-back-outline" size={30} color="#11408F" />
        ) : (
          <Ionicons name="chevron-back" size={30} color="#5b9cd6" />
        )}
      </TouchableOpacity>

      <View style={styles.heading}>
        <Text style={styles.headerText} numberOfLines={1}>
          {title}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    height: DEVICE_HEIGHT * 0.07,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    elevation: 5,
    shadowOffset: { width: 1, height: 1 },
    shadowColor: "grey",
    shadowOpacity: 0.5,
  },

  backIconHolder: {
    // backgroundColor: "red",
    height: "100%",
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    left: 0,
    position: "absolute",
  },
  heading: {
    alignContent: "center",
  },
  headerText: {
    color: "#11408F",
    fontWeight: "bold",
    fontSize: 20,
  },
});
