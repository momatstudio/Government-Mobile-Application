import React from "react";
import { Dimensions } from "react-native";
import { View, StyleSheet, Text, ActivityIndicator } from "react-native";

const windowHeight = Dimensions.get("window").height;

const ActivityLoader = ({ loadingText }) => {
  return (
    <View style={style.card}>
      <ActivityIndicator size="large" color="#5b9cd6" />
      <Text>{loadingText}</Text>
    </View>
  );
};
export default ActivityLoader;

const style = StyleSheet.create({
  card: {
    // backgroundColor:'white',
    padding: 30,
    // shadowColor: "#444",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    // shadowOpacity: 0.25,
    shadowRadius: 3.84,
    // elevation: 5,
    alignSelf: "center",
    alignContent: "center",
    position: "absolute",
    top: windowHeight / 2,
    borderRadius: 10,
  },
});
