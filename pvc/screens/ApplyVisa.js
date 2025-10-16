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
import ActivityLoader from "../components/ActivityLoader";

export default function ApplyVisa({ navigation }) {
  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const [fullNames, setFullNames] = React.useState("");
  const [surname, setSurname] = React.useState("");
  const [idNumber, setIdNumber] = React.useState("");
  const [nationality, setNationality] = React.useState("");
  const [birthDate, setBirthDate] = React.useState("");
  const [birthPlace, setBirthPlace] = React.useState("");
  const [gender, setGender] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const onApply = async () => {
    setIsLoading(true);
    if (fullNames === "") {
      alert("Please enter your full names before proceeding");
      setIsLoading(false);
    } else if (surname === "") {
      alert("You must enter surname");
      setIsLoading(false);
    } else if (idNumber === "") {
      alert("You must enter ID number");
      setIsLoading(false);
    } else if (nationality === "") {
      alert("fill in the required field for nationality");
      setIsLoading(false);
    } else if (birthDate === "") {
      alert("Enter Birth date");
      setIsLoading(false);
    } else if (birthPlace === "") {
      alert("Enter Birth Place");
      setIsLoading(false);
    } else if (gender === "") {
      alert("Enter Gender");
      setIsLoading(false);
    } else {
      const applicationID = idNumber;

      await db.collection("Applications").add({
        uid,
        userEmail,
        fullNames,
        surname,
        idNumber,
        nationality,
        stage: 1,
        birthDate,
        birthPlace,
        gender,
        applicationID,
        type: "Visa",
        status: "Pending",
      });

      sendEmail();

      navigation.navigate("UploadPic", {
        applicationType: "Visa Appication",
        fee: "350",
        applicationID,
        screen: "Home",
      });
      setIsLoading(false);
    }
  };

  const sendEmail = async () => {
    await axios
      .post("http://192.168.43.16:5000/api/sendemail", {
        from: "PVS app <matthewsmohau@gmail.com>",
        to: userEmail,
        subject: "Birth Certificate Application",
        text: "Your application has been received. Please not that your application will only be valid after making a payment",
        html: "<p>Your application has been received.</p> <p>Please note that your application will only be valid after your payment has been processed.</p><br/>Regards<br/>PVS",
      })
      .catch((error) => {
        alert(error);
      });
  };

  return (
    <View>
      <Header navigation={navigation} title={`Visa Application`} />
      <ScrollView contentContainerStyle={{ alignItems: "center" }}>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setFullNames}
          value={fullNames}
          placeholder="Full Names"
        />

        <TextInput
          style={styles.inputStyle}
          onChangeText={setSurname}
          value={surname}
          placeholder="Surname"
        />

        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdNumber}
          value={idNumber}
          placeholder="ID Number"
          keyboardType="number-pad"
        />

        <TextInput
          style={styles.inputStyle}
          onChangeText={setNationality}
          value={nationality}
          placeholder="Nationality"
        />

        <TextInput
          style={styles.inputStyle}
          onChangeText={setBirthDate}
          value={birthDate}
          placeholder="Birth Date"
        />
        <TextInput
          style={styles.inputStyle}
          onChangeText={setBirthPlace}
          value={birthPlace}
          placeholder="Birth Place"
        />
        <TextInput
          style={styles.inputStyle}
          onChangeText={setGender}
          value={gender}
          placeholder="Gender"
        />

        <TouchableOpacity onPress={onApply} style={styles.buttonStyle}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
        {isLoading && <ActivityLoader loadingText="Please wait..." />}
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
