import React from "react";
import {
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
} from "react-native";

export default function FullscreenImage({ uri, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={1}
      style={styles.fullImageContainer}
    >
      <ActivityIndicator size="large" color="blue" />
      <Image style={styles.imageStyle} source={{ uri }} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  fullImageContainer: {
    backgroundColor: "white",
    height: "100%",
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
  imageStyle: {
    height: "100%",
    width: "100%",
    position: "absolute",
  },
});
