import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ApplicationStatus from "../screens/ApplicationStatus";

import IDStatus from "../screens/IDStatus";
import PassportStatus from "../screens/PassportStatus";
import VisaStatus from "../screens/VisaStatus";
import MarriageCertificateStatus from "../screens/MarriageCertificateStatus";
import DeathCertificateStatus from "../screens/DeathCertificateStatus";
import BirthCertificateStatus from "../screens/BirthCertificateStatus";

const Stack = createNativeStackNavigator();

function StatusStack() {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator
        initialRouteName="ApplicationStatus"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Applications Status"
          component={ApplicationStatus}
        />

        <Stack.Screen
          name="BirthCertificateStatus"
          component={BirthCertificateStatus}
        />
        <Stack.Screen name="IDStatus" component={IDStatus} />
        <Stack.Screen name="PassportStatus" component={PassportStatus} />
        <Stack.Screen name="VisaStatus" component={VisaStatus} />
        <Stack.Screen
          name="MarriageCertificateStatus"
          component={MarriageCertificateStatus}
        />
        <Stack.Screen
          name="DeathCertificateStatus"
          component={DeathCertificateStatus}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default StatusStack;
