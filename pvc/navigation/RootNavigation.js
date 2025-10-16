import React from "react";

import firebase from "firebase";

import HomeStack from "./HomeStack";
import AuthStack from "./AuthStack";

export default function RootNavigation({ user }) {
  firebase.auth().onAuthStateChanged((user) => {
    if (Object.keys(user).length !== 0) return user;
  });
  console.log(user);
  if (user === undefined) {
    return <AuthStack />;
  }
  return <HomeStack user={user} />;
}
