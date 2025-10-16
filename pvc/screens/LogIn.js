import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  TextInput,
} from "react-native";

import ActivityLoader from "../components/ActivityLoader";

import firebase from "firebase";
import { Image } from "react-native";

export default function Login({ navigation }) {
  const [isLoading, setIsLoading] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const onPressLogIn = () => {
    setIsLoading(true);

    if (email.length == 0 || password.length == 0) {
      alert("Please fill in all the fields");
      setIsLoading(false);
      return;
    }

    firebase
      .auth()
      .signInWithEmailAndPassword(email.trim(), password)
      .then((user) => {
        // console.log(user);
        navigation.navigate("DrawerNavigation");
      })
      .catch((error) => {
        setIsLoading(false);
        // console.log(error);
        alert("Incorrect email or password");
      });

    // navigation.navigate("Home");
  };

  return (
    <ImageBackground
      // source={require("../assets/pvs-bg-image.png")}
      style={styles.bgImage}
    >
      <Image
        source={require("../assets/pvs-logo.png")}
        style={{ width: 250, height: 250 }}
      />
      {isLoading && <ActivityLoader loadingText="Logging in..." />}

      <TextInput
        style={styles.inputStyle}
        onChangeText={setEmail}
        value={email}
        placeholder="Email"
      />

      <TextInput
        style={styles.inputStyle}
        onChangeText={setPassword}
        value={password}
        placeholder="Password"
        secureTextEntry={true}
      />

      <TouchableOpacity onPress={onPressLogIn} style={styles.buttonStyle}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <Text
        onPress={() => navigation.navigate("ForgotPassword")}
        style={styles.forgotText}
      >
        Forgot Password?
      </Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    height: "100%",
    width: "100%",
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonStyle: {
    height: 50,
    width: 250,
    backgroundColor: "#11408f",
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
    width: 300,
    // backgroundColor: "white",
    // borderRadius: 5,
    borderBottomColor: "#11408f",
    borderBottomWidth: 1,
    marginTop: 10,
    paddingLeft: 10,
  },
  forgotText: {
    color: "white",
    marginTop: 28,
  },
});
