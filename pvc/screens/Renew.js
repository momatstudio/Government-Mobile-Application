import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import Button from "../components/Button";

import Dimensions from "../utilities/Dimensions";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function Renew({ navigation, route }) {
  return (
    <ScrollView
      contentContainerStyle={{
        height: "100%",
      }}
    >
      <View style={styles.container}>
        <Button
          screen="RenewPassport"
          title="Renew Passport"
          navigation={navigation}
        />
        <Button screen="RenewVisa" title="Renew Visa" navigation={navigation} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: SCREEN_WIDTH,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: DEVICE_HEIGHT * 0.07,
    marginTop: 20,
  },

  menuIconHolder: {
    // backgroundColor: "red",
    height: "100%",
    width: "15%",
    justifyContent: "center",
    alignItems: "center",
    left: 0,
    position: "absolute",
  },

  buttonStyle: {
    backgroundColor: "#797A80",
    height: DEVICE_HEIGHT * 0.06,
    width: "80%",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderRadius: 10,
    elevation: 5,
    shadowOffset: { width: 3, height: 3 },
    shadowColor: "grey",
    shadowOpacity: 1,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});
