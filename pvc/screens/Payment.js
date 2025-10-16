import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Switch,
} from "react-native";
import React, { useState, useEffect } from "react";

import firebase from "firebase";

import {
  CreditCardInput,
  LiteCreditCardInput,
} from "react-native-credit-card-input";

import Header from "../components/Header";
import CheckMark from "../components/CheckMark";

import Dimensions from "../utilities/Dimensions";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function Payment({ navigation, route }) {
  const axios = require("axios");

  const { applicationType, fee, applicationID, screen } = route.params;
  const [doneSaving, setDoneSaving] = useState(false);
  const [formData, setFormData] = useState({});

  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const handlePayments = async () => {
    // console.log(formData);

    if (!formData.valid) {
      alert("Please enter valid info appearing on your credit card");
      return;
    }

    try {
      await db.collection("Payments").add({
        useruid: uid,
        userEmail,
        applicationID,
        applicationType,
        cvc: formData.values.cvc,
        expiry: formData.values.expiry,
        name: formData.values.name,
        number: formData.values.number,
        postalCode: formData.values.postalCode,
        type: formData.values.type,
        fee,
      });

      sendEmail();

      setDoneSaving(true);

      setTimeout(() => {
        navigation.navigate(screen);
      }, 1000);
    } catch (error) {
      alert(error);
    }
  };

  const sendEmail = async () => {
    await axios
      .post("http://192.168.43.16:5000/api/sendemail", {
        from: "PVS app <matthewsmohau@gmail.com>",
        to: userEmail,
        subject: "Birth Certificate Application",
        text: "Your payment has been processed. We will contact you about your application status very soon",
        html:
          "<p>Your payment has been processed. We will contact you about your application status very soon</p><br/>" +
          "<table style='border: 1px solid black'>" +
          "<tr>" +
          "<th>Amount</th>" +
          "<th>Type</th>" +
          "<th>Reference number</th>" +
          "</tr>" +
          "<tr>" +
          `<td>${fee}</td>` +
          `<td>${applicationType}</td>` +
          `<td>${applicationID}</td>` +
          "</tr>" +
          "</table>",
      })
      .catch((error) => {
        alert(error);
      });
  };

  if (doneSaving) {
    return (
      <View style={{ justifyContent: "center", height: "100%" }}>
        <CheckMark />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{
        alignItems: "center",
      }}
    >
      <Header navigation={navigation} title={`Payment`} />

      <View style={styles.cardHolder}>
        <CreditCardInput
          autoFocus
          requiresName
          requiresCVC
          requiresPostalCode
          cardScale={1.0}
          labelStyle={styles.label}
          inputStyle={styles.input}
          validColor={"black"}
          invalidColor={"red"}
          placeholderColor={"darkgray"}
          onFocus={() => {}}
          onChange={(form) => {
            setFormData(form);
          }}
        />
      </View>

      <TouchableOpacity onPress={handlePayments} style={styles.buttonStyle}>
        <Text style={styles.buttonText}>Pay R{fee}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  cardHolder: {
    height: DEVICE_HEIGHT * 0.5,
    width: SCREEN_WIDTH,
    justifyContent: "center",
  },
  buttonStyle: {
    height: 50,
    width: 250,
    backgroundColor: "#11408F",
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
    width: "80%",
    backgroundColor: "white",
    borderRadius: 5,
    marginTop: 10,
    paddingLeft: 10,
  },
  forgotText: {
    color: "white",
    marginTop: 28,
  },
  switch: {
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 20,
  },
  container: {
    backgroundColor: "#F5F5F5",
    marginTop: 60,
  },
  label: {
    color: "black",
    fontSize: 12,
  },
  input: {
    fontSize: 16,
    color: "black",
  },
});
