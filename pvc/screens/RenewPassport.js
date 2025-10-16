import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import firebase from "firebase";

import Header from "../components/Header";

export default function RenewPassport({ navigation }) {
  const axios = require("axios");

  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const [idNumber, setIdNumber] = React.useState("");

  const onApply = () => {
    db.collection("Applications").add({
      uid,
      userEmail,
      idNumber,
      type: "Passport",
      isRenewed: "True",
      status: "Pending",
    });

    sendEmail();

    navigation.navigate("Payment", {
      applicationType: "Passport Renewals",
      fee: "110",
      screen: "Renew",
    });
  };

  const sendEmail = async () => {
    await axios
      .post("http://192.168.43.16:5000/api/sendemail", {
        from: "PVS app <matthewsmohau@gmail.com>",
        to: userEmail,
        subject: "Birth Certificate Application",
        text: "Your application renewal has been received. Please not that your re-application will only be valid after making a payment",
        html: "<p>Your application renewal has been received.</p> <p>Please note that your re-application will only be valid after your payment has been processed.</p><br/>Regards<br/>PVS",
      })
      .catch((error) => {
        alert(error);
      });
  };
  return (
    <View>
      <Header navigation={navigation} title={`Passport Renew`} />
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
        }}
      >
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdNumber}
          value={idNumber}
          placeholder="ID Number"
          keyboardType="number-pad"
        />

        <TouchableOpacity onPress={onApply} style={styles.buttonStyle}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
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
});
