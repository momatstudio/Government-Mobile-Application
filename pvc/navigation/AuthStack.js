import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LandingPage from "../screens/LandingPage";
import LogIn from "../screens/LogIn";
import SignUp from "../screens/SignUp";
import HomeStack from "./HomeStack";
import DrawerNavigation from "./DrawerNavigation";

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator
        initialRouteName="LandingPage"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="LogIn" component={LogIn} />
        <Stack.Screen name="SignUp" component={SignUp} />
        <Stack.Screen name="LandingPage" component={LandingPage} />
        <Stack.Screen name="DrawerNavigation" component={DrawerNavigation} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AuthStack;
