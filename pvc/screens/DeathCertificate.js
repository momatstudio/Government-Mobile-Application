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

export default function DeathCertificate({ navigation }) {
  const axios = require("axios");
  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const [date, setDate] = useState("");
  const [unabridgedCertificate, setUnabridgedCertificate] = useState(false);
  const [certifiedCopyOfBirth, setCertifiedCopyOfBirth] = useState(false);
  const [handWritenAbridgedCertificate, setHandWritenAbridgedCertificate] =
    useState(false);
  const [identityNumber, setIdentityNumber] = React.useState("");
  const [identityNumber1, setIdentityNumber1] = React.useState("");
  const [surname, setSurname] = React.useState("");
  const [surname1, setSurname1] = React.useState("");
  const [maidenName, setMaidenName] = React.useState("");
  const [forenames, setForenames] = React.useState("");
  const [deathEntryNumber, setdeathEntryNumber] = React.useState("");
  const [birthDate, setBirthDate] = React.useState("");
  const [cityBirth, setCityBirth] = React.useState("");
  const [townDeath, settownDeath] = React.useState("");
  const [nameOfUndertaker, setNameOfUndertaker] = React.useState("");
  const [initials, setInitials] = React.useState("");
  const [residentialAddress, setResidentialAddress] = React.useState("");
  const [postalAddress, setPostalAddress] = React.useState("");
  const [postalCode, setPostalCode] = React.useState("");
  const [telephoneNumber, setTelephoneNumber] = React.useState("");
  const [selectProvince, SelectedProvince] = useState("");
  const [isLoading, setIsLoading] = React.useState(false);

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

  const onApply = () => {
    if (identityNumber === "") {
      alert("Please enter the deseased identity number before proceeding");
    } else if (birthDate === "") {
      alert("You must enter the deseased date of birth");
    } else if (surname === "") {
      alert("You must enter the surname of the deseased");
    } else if (cityBirth === "") {
      alert("you must Enter the city of Birth");
    } else if (forenames === "") {
      alert("You must enter the forenames of the deseased");
    } else if (deathEntryNumber === "") {
      alert("Enter death entry number date");
    } else if (townDeath === "") {
      alert("Enter the city died in");
    } else if (nameOfUndertaker === "") {
      alert("Enter name of the undertaker");
    } else if (surname1 === "") {
      alert("You must enter the surname of the applicant");
    } else if (initials === "") {
      alert("You must enter the name of the apllicant");
    } else if (identityNumber1 === "") {
      alert(
        "Please enter the identity number of the applicant before proceeding"
      );
    } else if (residentialAddress === "") {
      alert(
        "Please enter residential address of the applicant before proceeding"
      );
    } else if (postalAddress === "") {
      alert("Please enter postal address of the applicant before proceeding");
    } else if (postalCode === "") {
      alert("Please enter postal code of the applicant before proceeding");
    } else if (telephoneNumber === "") {
      alert("Please enter telephone number of the applicant before proceeding");
    } else {
      const applicationID = identityNumber;

      db.collection("Applications").add({
        uid,
        userEmail,
        unabridgedCertificate,
        certifiedCopyOfBirth,
        computerPrintedAbriddgedCertificate,
        handWritenAbridgedCertificate,
        initials,
        surname,
        surname1,
        maidenName,
        forenames,
        deathEntryNumber,
        townDeath,
        nameOfUndertaker,
        residentialAddress,
        selectProvince,
        postalAddress,
        postalCode,
        telephoneNumber,
        idNumber: identityNumber,
        identityNumber1,
        stage: 1,
        birthDate,
        applicationID,
        type: "Death Certificate",
        status: "Pending",
      });

      sendEmail();

      navigation.navigate("Payment", {
        applicationType: "Death Certificate",
        fee: "140",
        screen: "Home",
      });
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
      <Header navigation={navigation} title={`Death Certificate Application`} />
      <ScrollView
        contentContainerStyle={{ alignItems: "center", paddingBottom: 25 }}
      >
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
          APPLICATION FOR DEATH CERTIFICATE
        </Text>
        <Text style={styles.textWrapper}>
          For use in the rebublic of south africa a computer printed certificate
          of death particulars is normaly used.Such a certificate complies with
          the requrements for which a death certificate is requred. An unbridged
          certificate is available and is issued mainly for overseas use.
          Indicate with a tick which certificate is required.
        </Text>
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Unabridged Certificate"}
          checked={unabridgedCertificate}
          onPress={() => setUnabridgedCertificate(!unabridgedCertificate)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Computer printed certificate"}
          checked={certifiedCopyOfBirth}
          onPress={() => setCertifiedCopyOfBirth(!certifiedCopyOfBirth)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Certified copy of register"}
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
        <Text style={styles.textHeader}>PARTICULARS OF DECEASED</Text>
        <Text style={styles.textWrapper}>identityNumber</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdentityNumber}
          value={identityNumber}
        />
        <Text style={styles.textWrapper}>Date of birth</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setBirthDate}
          value={birthDate}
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
        <Text style={styles.textWrapper}>Place of birth </Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setCityBirth}
          value={cityBirth}
        />
        <Text style={styles.textWrapper}>Forenames in Full</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setForenames}
          value={forenames}
        />
        <Text style={styles.textWrapper}>Date Of death</Text>
        <DatePicker
          style={styles.inputStyle}
          date={date}
          placeholder="Select date"
          format="DD-MM-YYYY"
          confirmBtnText="Confirm"
          cancelBtnText="Cancel"
          onDateChange={(d) => setDate(d)}
        />
        <Text style={styles.textWrapper}>Death entry number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setdeathEntryNumber}
          value={deathEntryNumber}
        />
        <Text style={styles.textWrapper}>Town/City of death</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={settownDeath}
          value={townDeath}
        />
        <Text style={styles.textWrapper}>Province of Birth</Text>
        <Picker
          style={styles.inputStyle}
          autoFocus={true}
          selectedValue={provinces}
          onValueChange={(item) => {
            SelectedProvince(item);
          }}
        >
          {provinces.map((l, index) => (
            <Picker.Item label={l} value={l} key={index} />
          ))}
        </Picker>
        <View
          style={{
            marginTop: 3,
            borderBottomColor: "black",
            borderBottomWidth: StyleSheet.hairlineWidth,
          }}
        />
        <Text style={styles.textWrapper}>nameOfUndertaker</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setNameOfUndertaker}
          value={nameOfUndertaker}
        />
        <Text style={styles.textHeader}>PARTICULARS OF APPLICANT</Text>
        <Text style={styles.textWrapper}>Surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setSurname1}
          value={surname1}
        />
        <Text style={styles.textWrapper}>initials</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setInitials}
          value={initials}
        />
        <Text style={styles.textWrapper}>identityNumber</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdentityNumber1}
          value={identityNumber1}
        />
        <Text style={styles.textWrapper}>Residential address</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setResidentialAddress}
          value={residentialAddress}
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
          onChangeText={setPostalCode}
          value={postalCode}
        />
        <Text style={styles.textWrapper}>Telephone number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setTelephoneNumber}
          value={telephoneNumber}
        />
        <TouchableOpacity onPress={onApply} style={styles.buttonStyle}>
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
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
