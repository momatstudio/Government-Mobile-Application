import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BirthCertificate from "../screens/BirthCertificate";
import ID from "../screens/ID";
import MarriageCertificate from "../screens/MarriageCertificate";
import DeathCertificate from "../screens/DeathCertificate";
import Home from "../screens/Home";
import ForgotPassword from "../screens/ForgotPassword";
import ApplyPassport from "../screens/ApplyPassport";
import UploadPic from "../screens/UploadPic";
import Payment from "../screens/Payment";
import ApplyVisa from "../screens/ApplyVisa";
import RenewVisa from "../screens/RenewVisa";
import RenewPassport from "../screens/RenewPassport";

const Stack = createNativeStackNavigator();

function HomeStack({ navigation }) {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={() => {
          return {
            headerShown: false,
            // headerTitle: () => <MainHeader navigation={navigation} />,
            headerTitle: false,
          };
        }}
      >
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="ApplyPassport" component={ApplyPassport} />
        <Stack.Screen name="UploadPic" component={UploadPic} />
        <Stack.Screen name="Payment" component={Payment} />
        <Stack.Screen name="ApplyVisa" component={ApplyVisa} />
        <Stack.Screen name="RenewVisa" component={RenewVisa} />
        <Stack.Screen name="RenewPassport" component={RenewPassport} />
        <Stack.Screen name="BirthCertificate" component={BirthCertificate} />
        <Stack.Screen name="ID" component={ID} />
        <Stack.Screen
          name="MarriageCertificate"
          component={MarriageCertificate}
        />
        <Stack.Screen name="DeathCertificate" component={DeathCertificate} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default HomeStack;
