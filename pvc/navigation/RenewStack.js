import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import RenewPassport from "../screens/RenewPassport";
import RenewVisa from "../screens/RenewVisa";
import Renew from "../screens/Renew";
import Payment from "../screens/Payment";
import HomeStack from "../navigation/HomeStack";

const Stack = createNativeStackNavigator();

function RenewStack() {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator
        initialRouteName="Renew"
        screenOptions={() => {
          return {
            headerShown: false,
            // headerTitle: () => <MainHeader navigation={navigation} />,
            headerTitle: false,
          };
        }}
      >
        <Stack.Screen name="Renew" component={Renew} />
        <Stack.Screen name="RenewVisa" component={RenewVisa} />
        <Stack.Screen name="RenewPassport" component={RenewPassport} />
        <Stack.Screen name="Payment" component={Payment} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default RenewStack;
