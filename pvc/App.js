import React from "react";
import "react-native-gesture-handler";
import firebase from "firebase";
import Routes from "./navigation";

import { LogBox } from "react-native";

LogBox.ignoreLogs(["Setting a timer"]);

// import { LogBox } from 'react-native';
// import _ from 'lodash';

const firebaseConfig = {
  apiKey: "AIzaSyAnrlOEF4BuiWKkyIh6DyK2wFFpM5-NNJw",
  authDomain: "pvc-v2.firebaseapp.com",
  projectId: "pvc-v2",
  storageBucket: "pvc-v2.appspot.com",
  messagingSenderId: "982190018678",
  appId: "1:982190018678:web:7f4fa766056bd9c5e2cf57",
};

!firebase.apps.length ? firebase.initializeApp(firebaseConfig) : firebase.app();

function Navigator() {
  return <Routes />;
}

export default Navigator;
