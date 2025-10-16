import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  TextInput,
} from "react-native";
import firebase from "firebase";

export default function ForgotPassword({ navigation }) {
  const [email, setEmail] = React.useState("");

  const onPressReset = () => {
    if (email === "") {
      alert("Email address is required");
    } else {
      firebase
        .auth()
        .sendPasswordResetEmail(email)
        .then(() => {
          alert("Password reset link has been sent to your email");
        })
        .catch((error) => {
          alert(error.message);
        });
    }
  };

  return (
    <ImageBackground
      source={require("../assets/landingImage.webp")}
      style={styles.bgImage}
    >
      <TextInput
        style={styles.inputStyle}
        onChangeText={setEmail}
        value={email}
        placeholder="Email"
      />

      <TouchableOpacity onPress={onPressReset} style={styles.buttonStyle}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>
    </ImageBackground>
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
  },
  buttonText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  inputStyle: {
    height: 50,
    width: 300,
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
