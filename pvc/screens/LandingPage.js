import { StatusBar } from "expo-status-bar";
import { Image } from "react-native";
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
} from "react-native";

export default function LandingPage({ navigation }) {
  return (
    <ImageBackground
      // source={require("../assets/pvs-bg-image.png")}
      style={styles.bgImage}
    >
      <Image
        source={require("../assets/pvs-logo.png")}
        style={{ width: 250, height: 250 }}
      />
      <TouchableOpacity
        onPress={() => navigation.navigate("LogIn")}
        style={styles.LoginButton}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("SignUp")}
        style={styles.buttonStyle}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>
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
  LoginButton: {
    height: 50,
    width: 250,
    backgroundColor: "#11408F",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    marginTop: 25,
  },
  buttonStyle: {
    height: 50,
    width: 250,
    backgroundColor: "#54676e",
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
});
