import { View, Text, TextInput, StyleSheet } from "react-native";
import React from "react";
import { useState } from "react";

import Dimensions from "../utilities/Dimensions";
import Button from "../components/Button";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

const ApplicationStatus = ({ navigation }) => {
  return (
    <View
      style={{ alignItems: "center", height: "100%", justifyContent: "center" }}
    >
      <View>
        <Text style={{ fontWeight: "700", paddingBottom: 20 }}>
          Choose Category
        </Text>
      </View>

      <Button
        title="BirthCertificate"
        screen="BirthCertificateStatus"
        navigation={navigation}
      />
      <Button title="ID" screen="IDStatus" navigation={navigation} />
      <Button
        title="Passport"
        screen="PassportStatus"
        navigation={navigation}
      />
      <Button title="Visa" screen="VisaStatus" navigation={navigation} />
      <Button
        title="MarriageCertificate"
        screen="MarriageCertificateStatus"
        navigation={navigation}
      />
      <Button
        title="Death Certificate"
        screen="DeathCertificateStatus"
        navigation={navigation}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputStyle: {
    height: 50,
    width: "90%",
    backgroundColor: "white",
    borderRadius: 5,
    marginTop: 10,
    paddingLeft: 10,
  },
  buttonStyle: {
    backgroundColor: "#11408F",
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
export default ApplicationStatus;
