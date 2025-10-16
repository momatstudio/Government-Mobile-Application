import { StyleSheet, View, ScrollView } from "react-native";

import Dimensions from "../utilities/Dimensions";

import Button from "../components/Button";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function Home({ navigation, route }) {
  return (
    <ScrollView
      contentContainerStyle={{
        justifyContent: "center",
        // backgroundColor: "black",
        height: "100%",
      }}
    >
      <View style={styles.container}>
        <Button
          title="Apply For Birth Certificate"
          screen="BirthCertificate"
          navigation={navigation}
        />

        <Button title="Apply For ID" screen="ID" navigation={navigation} />

        <Button
          title="Apply For Passport"
          screen="ApplyPassport"
          navigation={navigation}
        />

        <Button
          title="Apply For Visa"
          screen="ApplyVisa"
          navigation={navigation}
        />

        <Button
          title="Apply For Marriage Certificate"
          screen="MarriageCertificate"
          navigation={navigation}
        />

        <Button
          title="Apply For Death Certificate"
          screen="DeathCertificate"
          navigation={navigation}
        />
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
});
