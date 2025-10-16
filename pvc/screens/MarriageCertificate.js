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
import React from "react";
import { useState } from "react";
import DatePicker from "react-native-datepicker";
import { CheckBox } from "react-native-elements";
import firebase from "firebase";

import Header from "../components/Header";

export default function MarriageCertificate({ navigation }) {
  const axios = require("axios");
  const uid = firebase.auth().currentUser.uid;
  const userEmail = firebase.auth().currentUser.email;
  const db = firebase.firestore();

  const [selectProvince1, SelectedProvince1] = useState("");
  const [selectProvince2, SelectedProvince2] = useState("");
  const [unabridgedCertificate2, setUnabridgedCertificate2] = useState("");
  const [vaultCopy2, setVaultCopy2] = useState("");
  const [abriddgedCertificate2, setAbriddgedCertificate2] = useState("");
  const [date, setDate] = useState("");
  const [husband, setHusband] = useState(false);
  const [wife, setWife] = useState(false);
  const [legalRepresentative, setLegalRepresentative] = useState(false);
  const [other, setOther] = useState(false);
  const [Province1] = useState([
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
  ]);
  const [Province2] = useState([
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
  ]);
  const [identityNumber1, setIdentityNumber1] = React.useState("");
  const [identityNumber2, setIdentityNumber2] = React.useState("");
  const [identityNumber3, setIdentityNumber3] = React.useState("");
  const [forenames, setForenames] = React.useState("");
  const [surname1, setSurname1] = React.useState("");
  const [surname2, setSurname2] = React.useState("");
  const [surname, setSurname] = React.useState("");
  const [marriageOfficerSurname, setMarriageOfficerSurname] =
    React.useState("");
  const [previousMaidenSurname1, setPreviousMaidenSurname1] =
    React.useState("");
  const [previousMaidenSurname2, setPreviousMaidenSurname2] =
    React.useState("");
  const [forenames1, setForenames1] = React.useState("");
  const [forenames2, setForenames2] = React.useState("");
  const [forenames3, setForenames3] = React.useState("");
  const [designationNumber, setDesignationNumber] = React.useState("");
  const [marriageEntryNumber, setMarriageEntryNumber] = React.useState("");
  const [residentialAddress, setResidentialAddress] = React.useState("");
  const [district, setDistrict] = React.useState("");
  const [townOfMarriage, setTownOfMarriage] = React.useState("");
  const [postalCode, setPostalCode] = React.useState("");
  const [telephoneNumber, setTelephoneNumber] = React.useState("");
  const [cellphoneNumber, setCellphoneNumber] = React.useState("");
  const [specification, setSpecification] = React.useState("");
  const [unabridgedCertificate, setUnabridgedCertificate] = React.useState("");
  const [vaultCopy, setVaultCopy] = React.useState("");
  const [abriddgedCertificate, setAbriddgedCertificate] = React.useState("");
  const [handWritenAbridgedCertificate, setHandWritenAbridgedCertificate] =
    React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const onApply = () => {
    db.collection("Applications").add({
      uid,
      userEmail,
      selectProvince1,
      selectProvince2,
      unabridgedCertificate2,
      vaultCopy2,
      abriddgedCertificate2,
      date,
      husband,
      wife,
      legalRepresentative,
      other,
      type: "Marriage Certificate",
      idNumber: identityNumber1,
      identityNumber2,
      identityNumber3,
      forenames,
      surname,
      surname1,
      surname2,
      marriageOfficerSurname,
      previousMaidenSurname1,
      previousMaidenSurname2,
      forenames1,
      forenames2,
      forenames3,
      designationNumber,
      marriageEntryNumber,
      residentialAddress,
      district,
      townOfMarriage,
      postalCode,
      telephoneNumber,
      cellphoneNumber,
      specification,
      unabridgedCertificate,
      vaultCopy,
      abriddgedCertificate,
      handWritenAbridgedCertificate,
      status: "Pending",
    });

    sendEmail();

    navigation.navigate("Payment", {
      applicationType: "Marriage Certificate",
      fee: "60",
      screen: "Home",
    });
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
    <View style={{ marginBottom: 20 }}>
      <Header navigation={navigation} title={`Marriage Certificate`} />
      <ScrollView
        contentContainerStyle={{
          alignItems: "center",
          justifyContent: "center",
          // height: "100%",
        }}
      >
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
            // alignSelf: "center",
            alignItems: "center",
            textAlign: "center",
            width: "80%",
          }}
        >
          APPLICATION FOR MARRIAGE CERTIFICATE
        </Text>
        <Text style={styles.textWrapper}>
          For use in the rebublic of south africa. Indicate with a tick which
          certificate is required. Applications that are legible shall not be
          accepted
        </Text>
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Unabridged Certificate"}
          checked={unabridgedCertificate}
          onPress={() => setUnabridgedCertificate(!unabridgedCertificate)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Certified copy of Marriage Register(vault copy)"}
          checked={vaultCopy}
          onPress={() => setVaultCopy(!vaultCopy)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Abriddged certificate"}
          checked={abriddgedCertificate}
          onPress={() => setAbriddgedCertificate(!abriddgedCertificate)}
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
        <Text style={styles.textHeader}>PARTICULARS OF HUSBAND/PARTNER A</Text>
        <Text style={styles.textWrapper}>identity Number1</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdentityNumber1}
          value={identityNumber1}
        />
        <Text style={styles.textWrapper}>Marriage entry number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setMarriageEntryNumber}
          value={marriageEntryNumber}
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
        <Text style={styles.textWrapper}>Surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setSurname}
          value={surname}
        />
        <Text style={styles.textWrapper}>Previous/Maiden surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setPreviousMaidenSurname1}
          value={previousMaidenSurname1}
        />
        <Text style={styles.textWrapper}>ForenamesInFull</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setForenames}
          value={forenames}
        />
        <Text style={styles.textHeader}>PARTICULARS OF WIFE/PARTNER B</Text>
        <Text style={styles.textWrapper}>identity Number2</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdentityNumber2}
          value={identityNumber2}
        />
        <Text style={styles.textWrapper}>Marriage entry number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setMarriageEntryNumber}
          value={marriageEntryNumber}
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
        <Text style={styles.textWrapper}>Surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setSurname1}
          value={surname1}
        />
        <Text style={styles.textWrapper}>Previous/Maiden surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setPreviousMaidenSurname2}
          value={previousMaidenSurname2}
        />
        <Text style={styles.textWrapper}>ForenamesInFull</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setForenames1}
          value={forenames1}
        />
        <Text style={styles.textHeader}>PARTICULARS OF MARRIAGE</Text>
        <Text style={styles.textWrapper}>Type of marriage</Text>
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Unabridged Certificate"}
          checked={unabridgedCertificate2}
          onPress={() => setUnabridgedCertificate2(!unabridgedCertificate2)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Certified copy of Marriage Register(vault copy"}
          checked={vaultCopy2}
          onPress={() => setVaultCopy2(!vaultCopy2)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Abriddged certificate"}
          checked={abriddgedCertificate2}
          onPress={() => setAbriddgedCertificate2(!abriddgedCertificate2)}
        />
        <Text style={styles.textWrapper}>Date Of Marriage</Text>
        <DatePicker
          style={styles.inputStyle}
          date={date}
          placeholder="Select date"
          format="DD-MM-YYYY"
          confirmBtnText="Confirm"
          cancelBtnText="Cancel"
          onDateChange={(d) => setDate(d)}
        />
        <Text style={styles.textWrapper}>Marriage officer: Surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setMarriageOfficerSurname}
          value={marriageOfficerSurname}
        />
        <Text style={styles.textWrapper}>Forenames in full</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setForenames2}
          value={forenames2}
        />
        <Text style={styles.textWrapper}>Designation number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setDesignationNumber}
          value={designationNumber}
        />
        <Text style={styles.textWrapper}>Place of marriage/District. Town</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setTownOfMarriage}
          value={townOfMarriage}
        />
        <Text style={styles.textWrapper}>Province</Text>
        <Picker
          style={styles.inputStyle}
          autoFocus={true}
          selectedValue={selectProvince1}
          onValueChange={(itemVal) => {
            SelectedProvince1(itemVal);
          }}
        >
          {Province1.map((l) => (
            <Picker.Item label={l} value={l} />
          ))}
        </Picker>

        <Text style={styles.textHeader}>PARTICULARS OF APPLICANT</Text>
        <Text style={styles.textWrapper}>identityNumber3</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setIdentityNumber3}
          value={identityNumber3}
        />
        <Text style={styles.textWrapper}>Surname</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setSurname2}
          value={surname2}
        />
        <Text style={styles.textWrapper}>Forenames</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setForenames3}
          value={forenames3}
        />
        <Text style={styles.textWrapper}>Residential address</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setResidentialAddress}
          value={residentialAddress}
        />
        <Text style={styles.textWrapper}>District/Town</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setDistrict}
          value={district}
        />
        <Text style={styles.textWrapper}>Province</Text>
        <Picker
          style={styles.inputStyle}
          autoFocus={true}
          selectedValue={selectProvince2}
          onValueChange={(itemVal) => {
            SelectedProvince2(itemVal);
          }}
        >
          {Province2.map((l) => (
            <Picker.Item label={l} value={l} />
          ))}
        </Picker>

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
        <Text style={styles.textWrapper}>Cellphone number</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setCellphoneNumber}
          value={cellphoneNumber}
        />
        <Text style={styles.textWrapper}>
          Relationship to the married couple
        </Text>
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Husband/Partner A"}
          checked={husband}
          onPress={() => setHusband(!husband)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Wife/Partner B"}
          checked={wife}
          onPress={() => setWife(!wife)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Legal Representative"}
          checked={legalRepresentative}
          onPress={() => setLegalRepresentative(!legalRepresentative)}
        />
        <CheckBox
          containerStyle={{ marginLeft: 10, width: "90%" }}
          title={"Other, Please specify"}
          checked={other}
          onPress={() => setOther(!other)}
        />
        <Text style={styles.textWrapper}>Please specify here</Text>
        <TextInput
          style={styles.inputStyle}
          onChangeText={setSpecification}
          value={specification}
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
    marginTop: 10,
    marginBottom: 40,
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
  textWrapper: {
    alignItems: "center",
    textAlign: "center",
    width: "80%",
  },
});
