import React from "react";
import AuthStack from "./AuthStack";

import firebase from "firebase";

import DrawerNavigation from "./DrawerNavigation";

export default function Routes() {
  if (firebase.auth().currentUser) return <DrawerNavigation />;
  return <AuthStack />;
}
