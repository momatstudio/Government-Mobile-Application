import * as React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";

import CustomDrawer from "../components/CustomDrawer";

import HomeStack from "./HomeStack";
import RenewStack from "./RenewStack";
import StatusStack from "../navigation/StatusStack";

import Profile from "../screens/Profile";
import Messages from "../screens/Messages";

const Drawer = createDrawerNavigator();

export default function DrawerNavigation() {
  return (
    <NavigationContainer independent={true}>
      <Drawer.Navigator
        initialRouteName="HomeStack"
        drawerContent={(props) => <CustomDrawer {...props} />}
        screenOptions={{
          headerShown: true,
          drawerActiveBackgroundColor: "#11408F",
          drawerActiveTintColor: "#fff",
          drawerInactiveTintColor: "black",
          headerTitleStyle: {
            color: "#fff",
          },
          headerStyle: {
            backgroundColor: "#11408F",
          },
        }}
      >
        <Drawer.Screen name="Apply" component={HomeStack} />
        <Drawer.Screen name="Renew" component={RenewStack} />
        <Drawer.Screen name="Messages" component={Messages} />
        <Drawer.Screen name="Application Status" component={StatusStack} />
        <Drawer.Screen name="Personal Info" component={Profile} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
