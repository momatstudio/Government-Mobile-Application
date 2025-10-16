import { View, Text, TextInput, StyleSheet } from "react-native";
import React from "react";
import { useState } from "react";
import { TouchableOpacity } from "react-native";

import firebase from "firebase";

import Dimensions from "../utilities/Dimensions";

import Header from "../components/Header";
import ActivityLoader from "../components/ActivityLoader";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

const MarriageCertificateStatus = ({ navigation }) => {
  const [idNumber, setIdNumber] = useState("");
  const [application, setApplication] = useState();
  const [isLoading, setIsLoading] = useState(false);

  const db = firebase.firestore();

  const handleCheckStatus = async () => {
    if (!idNumber) {
      alert("Please enter your id number");
      return;
    }
    try {
      setIsLoading(true);
      await db
        .collection("Applications")
        .where("type", "==", "Marriage Certificate")
        .where("idNumber", "==", idNumber)
        .get()
        .then((snap) => {
          snap.forEach((doc) => {
            setApplication(doc.data());
          });

          setIsLoading(false);
        });
    } catch (error) {
      setIsLoading(false);
      alert(error);
    }
  };

  return (
    <View style={{ alignItems: "center", height: "100%" }}>
      <Header navigation={navigation} title={`Marriage Certificate Status`} />
      {isLoading && <ActivityLoader loadingText="Checking status..." />}
      <View
        style={{
          alignItems: "center",
          marginTop: 20,
          marginBottom: 20,
          width: "100%",
        }}
      >
        <Text style={{ fontWeight: "700" }}>Enter your ID number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdNumber}
          value={idNumber}
          placeholder="ID Number"
          keyboardType="number-pad"
        />
        <TouchableOpacity
          style={styles.buttonStyle}
          onPress={handleCheckStatus}
        >
          <Text style={styles.buttonText}>Check</Text>
        </TouchableOpacity>

        <View
          style={{
            paddingBottom: 5,
            marginBottom: 20,
            borderBottomColor: "#11408F",
            borderBottomWidth: 1,
          }}
        >
          <Text style={{ color: "#11408F" }}>Results</Text>
        </View>

        {application && (
          <View style={styles.container}>
            <Text style={styles.text}>{application.status}</Text>
          </View>
        )}

        {!application && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Empty</Text>
          </View>
        )}
      </View>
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
  container: {
    backgroundColor: "#797A80",
    width: "80%",
    marginTop: 20,
    borderRadius: 5,
  },

  text: {
    padding: 10,
    color: "white",
  },

  emptyContainer: {},
  emptyText: {
    color: "gray",
    fontSize: 20,
  },
  buttonStyle: {
    height: 50,
    width: 250,
    backgroundColor: "#11408F",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    marginTop: 25,
    marginBottom: 35,
  },
  buttonText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
});

export default MarriageCertificateStatus;
