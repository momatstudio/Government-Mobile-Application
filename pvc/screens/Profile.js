import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";

import firebase from "firebase";

export default function Profile({ navigation }) {
  // const { user } = route.params;

  const [user, setUser] = useState({});

  const [fullNames, setFullNames] = useState("");
  const [surname, setSurname] = useState("");
  const [email, setEmail] = useState("");
  const [cellNumber, setCellNumber] = useState("");
  const [idNumber, setIdnumber] = useState("");
  const [postalAddress, setPostalAddress] = useState("");
  const [physicalAddress, setPhysicalAddress] = useState("");
  const [city, setCity] = useState("");
  const [town, setTown] = useState("");
  const [suburb, setSuburb] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const handleUpdateProfile = async () => {
    try {
      firebase
        .database()
        .ref("Users/" + firebase.auth().currentUser.uid)
        .update({
          fullNames,
          surname,
          email,
          cellNumber,
          idNumber,
          postalAddress,
          physicalAddress,
          city,
          town,
          suburb,
          postalCode,
        });
    } catch (error) {
      alert(error.message);
    }
  };

  const fetchUserData = async () => {
    const auth = firebase.auth();
    const db = firebase.database();

    const uid = auth.currentUser.uid;

    db.ref("Users/" + uid).on("value", (snapshot) => {
      const user = snapshot.val();
      // setUser(user);
      setFullNames(user.fullNames);
      setEmail(user.email);
      setSurname(user.surname);
    });
  };

  useEffect(() => {
    fetchUserData();
  }, []);

  return (
    <View>
      {/* <Header navigation={navigation} title="Profile" /> */}
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <View style={{ alignItems: "center", marginTop: 20, marginBottom: 20 }}>
          <Text style={styles.label}>Full Names</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setFullNames}
            value={fullNames}
            placeholder="Full names"
          />

          <Text style={styles.label}>Surname</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setSurname}
            value={surname}
            placeholder="Surname"
          />

          <Text style={styles.label}>Email Address</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setEmail}
            value={email}
            placeholder="Email Address"
          />

          <Text style={styles.label}>Cell Number</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setCellNumber}
            value={cellNumber}
            placeholder="Cell Number"
          />

          <Text style={styles.label}>Id Number</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setIdnumber}
            value={idNumber}
            placeholder="Id Number"
          />

          <Text style={styles.label}>Postal Address</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setPostalAddress}
            value={postalAddress}
            placeholder="Postal Address"
          />

          <Text style={styles.label}>Physical Address</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setPhysicalAddress}
            value={physicalAddress}
            placeholder="Physical Address"
          />

          <Text style={styles.label}>City</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setCity}
            value={city}
            placeholder="City"
          />

          <Text style={styles.label}>Town</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setTown}
            value={town}
            placeholder="Town"
          />

          <Text style={styles.label}>Suburb or Complex</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setSuburb}
            value={suburb}
            placeholder="Suburb or Complex"
          />

          <Text style={styles.label}>Postal Code</Text>
          <TextInput
            style={styles.inputStyle}
            onChangeText={setPostalCode}
            value={postalCode}
            placeholder="Postal Code"
          />

          <TouchableOpacity
            onPress={handleUpdateProfile}
            style={styles.buttonStyle}
          >
            <Text style={styles.buttonText}>Update</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "grey",
    alignItems: "center",
    justifyContent: "center",
  },
  bgImage: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  label: {
    fontWeight: "700",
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
    margin: 10,
    textAlign: "center",
  },
  forgotText: {
    color: "white",
    marginTop: 28,
  },
});
