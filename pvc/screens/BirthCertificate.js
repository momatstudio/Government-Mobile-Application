import {
  View,
  Text,
  Picker,
  ActivityLoader,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import React, { useState } from "react";

import DatePicker from "react-native-datepicker";
import { CheckBox } from "react-native-elements";

import firebase from "firebase";

import Header from "../components/Header";

export default function BirthCertificate({ navigation }) {
  const axios = require("axios");
  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const [selectedProvince, setSelectedProvince] = useState("");
  const [date, setDate] = useState("");
  const [unabridgedCertificate, setUnabridgedCertificate] = useState(false);
  const [certifiedCopyOfBirth, setCertifiedCopyOfBirth] = useState(false);
  const [
    computerPrintedAbriddgedCertificate,
    setComputerPrintedAbriddgedCertificate,
  ] = useState(false);
  const [handWritenAbridgedCertificate, setHandWritenAbridgedCertificate] =
    useState(false);
  const [identityNumber, setIdentityNumber] = useState("");
  const [surname, setSurname] = useState("");
  const [surname1, setSurname1] = useState("");
  const [surname2, setSurname2] = useState("");
  const [maidenName, setMaidenName] = useState("");
  const [forenames, setForenames] = useState("");
  const [forenames1, setForenames1] = useState("");
  const [forenames2, setForenames2] = useState("");
  const [forenames3, setForenames3] = useState("");
  const [birthEntryNumber, setbirthEntryNumber] = useState("");
  const [place, setPlace] = useState("");
  const [townBirth, settownBirth] = useState("");
  const [province, setProvince] = useState("");
  const [postalAddress, setPostalAddress] = useState("");
  const [postalCode, setpostalCode] = useState("");
  const [telephoneNumber, settelephoneNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const provinces = [
    "",
    "Mpumalanga",
    "KwaZulu-Natal",
    "Gauteng",
    "Limpopo",
    "Free State",
    "North West",
    "Western Cape",
    "Eastern Cape",
    "Northern Cape",
  ];

  const onApply = async () => {
    if (identityNumber === "") {
      alert("Id number required");
    }
    if (forenames === "") {
      alert("Please enter your names before proceeding");
    } else if (surname === "") {
      alert("You must enter surname");
    } else if (maidenName === "") {
      alert("You must enter maiden Name");
    } else if (forenames === "") {
      alert("You must enter forenames");
    } else if (forenames1 === "") {
      alert("You must enter forenames");
    } else if (forenames2 === "") {
      alert("You must enter forenames");
    } else if (birthEntryNumber === "") {
      alert("Enter birth entry number");
    } else if (townBirth === "") {
      alert("Enter birth town");
    } else if (selectedProvince === "") {
      alert("You must enter province");
    } else if (postalAddress === "") {
      alert("You must enter postal address");
    } else if (postalCode === "") {
      alert("You must enter postal code");
    } else if (telephoneNumber === "") {
      alert("You must enter telephone number");
    } else {
      const applicationID = identityNumber;

      try {
        db.collection("Applications").add({
          type: "Birth Certificate",
          userEmail,
          uid,
          unabridgedCertificate,
          certifiedCopyOfBirth,
          computerPrintedAbriddgedCertificate,
          handWritenAbridgedCertificate,
          surname,
          surname1,
          surname2,
          maidenName,
          forenames,
          forenames1,
          forenames2,
          forenames3,
          birthEntryNumber,
          place,
          townBirth,
          province,
          postalAddress,
          postalCode,
          telephoneNumber,
          idNumber: identityNumber,
          stage: 1,
          status: "Pending",
        });

        sendEmail();

        navigation.navigate("Payment", {
          applicationType: "Birth Certificate",
          applicationID,
          fee: "140",
          screen: "Home",
        });
      } catch (error) {
        alert(error);
      }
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
      <Header
        navigation={navigation}
        title={`Application For Birth Certificate`}
      />
      <ScrollView style={{ width: "100%" }}>
        <View style={{ alignItems: "center", marginTop: 20, marginBottom: 20 }}>
          {isLoading && <ActivityLoader loadingText="Please wait..." />}
          <Text
            style={{
              marginTop: 50,
              fontSize: 12,
              fontWeight: "300",
              alignSelf: "center",
            }}
          >
            REPUBLIC OF SOUTH AFRICA
          </Text>
          <Text
            style={{
              marginTop: 10,
              fontSize: 16,
              fontWeight: "600",
              alignSelf: "center",
            }}
          >
            DEPARTMENT OF HOME AFFAIRS
          </Text>
          <Text
            style={{
              marginTop: 10,
              fontSize: 18,
              fontWeight: "bold",
              alignSelf: "center",
            }}
          >
            APPLICATION FOR BIRTH CERTIFICATE
          </Text>
          <Text style={styles.textWrapper}>
            For use in the rebublic of south africa a computer printed
            certificate of birth particulars is normaly used.Such a certificate
            complies with the requrements for which a birth certificate is
            requred. An unbridged certificate is availabla and is issued mainly
            from overseas purposes. Indicate with a tick which certificate is
            required.
          </Text>
          <CheckBox
            containerStyle={{ marginLeft: 10, width: "90%" }}
            title={"Unabridged Certificate"}
            checked={unabridgedCertificate}
            onPress={() => setUnabridgedCertificate(!unabridgedCertificate)}
          />
          <CheckBox
            containerStyle={{ marginLeft: 10, width: "90%" }}
            title={"Certified copy of birth"}
            checked={certifiedCopyOfBirth}
            onPress={() => setCertifiedCopyOfBirth(!certifiedCopyOfBirth)}
          />
          <CheckBox
            containerStyle={{ marginLeft: 10, width: "90%" }}
            title={"Computer printed abriddged certificate"}
            checked={computerPrintedAbriddgedCertificate}
            onPress={() =>
              setComputerPrintedAbriddgedCertificate(
                !computerPrintedAbriddgedCertificate
              )
            }
          />
          <CheckBox
            containerStyle={{ marginLeft: 10, width: "90%" }}
            title={"Hand writen abridged certificate"}
            checked={handWritenAbridgedCertificate}
            onPress={() =>
              setHandWritenAbridgedCertificate(!handWritenAbridgedCertificate)
            }
          />
          <View
            style={{
              marginTop: 3,
              borderBottomColor: "black",
              borderBottomWidth: StyleSheet.hairlineWidth,
            }}
          />
          <Text style={styles.textHeader}>PARTICULARS OF PERSON CONCERNED</Text>
          <Text style={styles.textWrapper}>identity Number</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setIdentityNumber}
            value={identityNumber}
            keyboardType="numeric"
          />
          <Text style={styles.textWrapper}>Surname</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setSurname}
            value={surname}
          />
          <Text style={styles.textWrapper}>Maiden name if a married woman</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setMaidenName}
            value={maidenName}
          />
          <Text style={styles.textWrapper}>Forenames in Full</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setForenames}
            value={forenames}
          />
          <Text style={styles.textWrapper}>Date Of Birth</Text>
          <DatePicker
            style={styles.inputStyle}
            date={date}
            placeholder="Select date"
            format="DD-MM-YYYY"
            confirmBtnText="Confirm"
            cancelBtnText="Cancel"
            onDateChange={(d) => setDate(d)}
          />
          <Text style={styles.textWrapper}>Birth entry number</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setbirthEntryNumber}
            value={birthEntryNumber}
          />
          <Text style={styles.textWrapper}>Town/City of birth</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={settownBirth}
            value={townBirth}
          />
          <Text style={styles.textWrapper}>Province of Birth</Text>
          <Picker
            style={styles.inputStyle}
            autoFocus={true}
            selectedValue={selectedProvince}
            onValueChange={(itemVal) => setSelectedProvince(itemVal)}
          >
            {provinces.map((item, index) => (
              <Picker.Item label={item} value={item} key={index} />
            ))}
          </Picker>
          <View
            style={{
              marginTop: 3,
              borderBottomColor: "black",
              borderBottomWidth: StyleSheet.hairlineWidth,
            }}
          />
          <Text style={styles.textHeader}>PARTICULARS OF FATHER</Text>
          <Text style={styles.textWrapper}>Surname</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setSurname1}
            value={surname1}
          />
          <Text style={styles.textWrapper}>Forenames in full</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setForenames1}
            value={forenames1}
          />
          <View
            style={{
              marginTop: 3,
              borderBottomColor: "black",
              borderBottomWidth: StyleSheet.hairlineWidth,
            }}
          />
          <Text style={styles.textHeader}>PARTICULARS OF MOTHER</Text>
          <Text style={styles.textWrapper}>Maiden name</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setMaidenName}
            value={maidenName}
          />
          <Text style={styles.textWrapper}>Forenames in full</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setForenames2}
            value={forenames2}
          />
          <View
            style={{
              marginTop: 3,
              borderBottomColor: "black",
              borderBottomWidth: StyleSheet.hairlineWidth,
            }}
          />
          <Text style={styles.textHeader}>PARTICULARS OF APPLICANT</Text>
          <Text style={styles.textWrapper}>Surname</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setSurname2}
            value={surname2}
          />
          <Text style={styles.textWrapper}>Forenames in full</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setForenames3}
            value={forenames3}
          />
          <Text style={styles.textWrapper}>Postal address</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setPostalAddress}
            value={postalAddress}
          />
          <Text style={styles.textWrapper}>Postal Code</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setpostalCode}
            value={postalCode}
          />
          <Text style={styles.textWrapper}>Telephone number</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={settelephoneNumber}
            value={telephoneNumber}
          />

          <TouchableOpacity onPress={onApply} style={styles.buttonStyle}>
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  textWrapper: {
    marginHorizontal: 10,
    marginTop: 5,
    fontSize: 13,
    fontWeight: "400",
  },
  inputText: {
    marginHorizontal: 10,
    width: "90%",
    height: 44,
    backgroundColor: "grey",
    borderRadius: 6,
    marginTop: 6,
    paddingHorizontal: 10,
  },
  textHeader: {
    marginTop: 3,
    marginHorizontal: 10,
    fontSize: 13,
    fontWeight: "bold",
  },
  pickerStyle: {
    marginHorizontal: 10,
    width: "90%",
    height: 44,
    backgroundColor: "grey",
    borderRadius: 6,
    marginTop: 6,
    paddingHorizontal: 10,
  },
  datePicker: {
    width: "90%",
    marginHorizontal: 10,
    backgroundColor: "grey",
  },
  inputStyle: {
    height: 50,
    width: "90%",
    backgroundColor: "white",
    borderRadius: 5,
    marginTop: 10,
    paddingLeft: 10,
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
