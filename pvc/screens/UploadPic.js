import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import firebase from "firebase";
import { Camera } from "expo-camera";
import * as FaceDetector from "expo-face-detector";

import { useFocusEffect } from "@react-navigation/native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";

import Header from "../components/Header";
import CameraPermisionView from "../components/CameraPermisionView";
import ActivityLoader from "../components/ActivityLoader";

import Dimensions from "../utilities/Dimensions";

const { SCREEN_WIDTH, DEVICE_HEIGHT } = Dimensions;

export default function UploadPic({ navigation, route }) {
  const axios = require("axios");
  const { applicationType, fee, applicationID } = route.params;

  const [capturedPhotos, setCapturedPhotos] = React.useState({
    selfiePhoto: null,
    idPhoto: null,
  });
  const [capturedIdPhoto, setCapturedIdPhoto] = React.useState(null);

  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [type, setType] = useState(Camera.Constants.Type.back);
  const [flashMode, setFlashMode] = useState(Camera.Constants.FlashMode.off);
  const [cameraIsReady, setCameraIsReady] = useState(false);
  const [mountCamera, setMountCamera] = useState(false);
  const [isTakingPicture, setIsTakingPicture] = useState(false);
  const [isTakingSelfie, setIsTakingSelfie] = useState(false);
  const [captureButtonColor, setCaptureButtonColor] = useState("white");
  const [faceData, setFaceData] = useState([]);

  const cameraRef = useRef();

  const RequestCameraPermision = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasCameraPermission(status === "granted");
  };

  const getCameraPermision = async () => {
    const { status } = await Camera.getCameraPermissionsAsync();
    setHasCameraPermission(status === "granted");
  };
  const takePicture = async () => {
    setCaptureButtonColor("green");

    const capturedPhoto = await cameraRef?.current.takePictureAsync();

    if (isTakingSelfie) {
      setCapturedPhotos({ ...capturedPhotos, selfiePhoto: capturedPhoto.uri });
      setType(Camera.Constants.Type.back);
    } else {
      setCapturedPhotos({ ...capturedPhotos, idPhoto: capturedPhoto.uri });
      setType(Camera.Constants.Type.front);
    }
    setMountCamera(false);
    setCaptureButtonColor("white");
    setIsTakingPicture(false);
  };
  useEffect(() => {
    getCameraPermision();
  }, []);

  useFocusEffect(
    useCallback(() => {
      setMountCamera(true);
    }, [])
  );
  const uploadImageAsync = async (uriObject) => {
    setIsLoading(true);
    const { selfiePhoto, idPhoto } = uriObject;

    console.log("images", selfiePhoto, idPhoto);

    // upload selfiePhoto
    var blob = await new Promise((resolve, reject) => {
      var xhr = new XMLHttpRequest();
      xhr.onload = function () {
        resolve(xhr.response);
      };
      xhr.onerror = function (e) {
        console.log(e);
        reject(new TypeError("Network request failed"));
      };
      xhr.responseType = "blob";
      xhr.open("GET", selfiePhoto, true);
      xhr.send(null);
    });

    var ref = firebase
      .storage()
      .ref("ApplicationFiles/" + applicationType + "/" + applicationID)
      .child(new Date().toISOString());
    var snapshot = await ref.put(blob);
    blob.close();

    // upload idPhoto
    var blob = await new Promise((resolve, reject) => {
      var xhr = new XMLHttpRequest();
      xhr.onload = function () {
        resolve(xhr.response);
      };
      xhr.onerror = function (e) {
        console.log(e);
        reject(new TypeError("Network request failed"));
      };
      xhr.responseType = "blob";
      xhr.open("GET", idPhoto, true);
      xhr.send(null);
    });

    var ref = firebase
      .storage()
      .ref("ApplicationFiles/" + applicationType + "/" + applicationID)
      .child(new Date().toISOString());
    var snapshot = await ref.put(blob);
    blob.close();

    sendEmail();

    navigation.navigate("Payment", { applicationType, fee, applicationID });
    setIsLoading(false);
  };

  const sendEmail = async () => {
    await axios
      .post("http://192.168.43.16:5000/api/sendemail", {
        from: "PVS app <matthewsmohau@gmail.com>",
        to: userEmail,
        subject: "Passport Application",
        text: "Your application has been received. Please not that your application will only be valid after making a payment",
        html: "<p>Your application has been received.</p> <p>Please note that your application will only be valid after your payment has been processed.</p><br/>Regards<br/>PVS",
      })
      .catch((error) => {
        alert(error);
      });
  };

  if (!hasCameraPermission) {
    return (
      <View style={{ alignItems: "center" }}>
        <Header navigation={navigation} title="Camera Permision" />
        <CameraPermisionView
          RequestCameraPermision={RequestCameraPermision}
          title={
            "Allow access to your device camera so that you can take pictures"
          }
        />
      </View>
    );
  }

  function getFaceDataView() {
    return faceData.map((face, index) => {
      const eyesShut =
        face.rightEyeOpenProbability < 0.4 && face.leftEyeOpenProbability < 0.4;
      const winking =
        !eyesShut &&
        (face.rightEyeOpenProbability < 0.4 ||
          face.leftEyeOpenProbability < 0.4);
      const smiling = face.smilingProbability > 0.7;

      return (
        <View style={{ width: "100%", height: "100%" }} key={index}>
          <View style={styles.faces}>
            <Text style={styles.faceDesc}>
              Eyes shut: {eyesShut.toString()}
            </Text>
            <Text style={styles.faceDesc}>winking: {winking.toString()}</Text>
            <Text style={styles.faceDesc}>smiling: {smiling.toString()}</Text>
          </View>
        </View>
      );
    });
    // }
  }

  const handleFacesDetected = ({ faces }) => {
    setFaceData(faces);
    console.log(faces);
  };

  if (isTakingPicture) {
    return (
      <View style={{ flex: 1, backgroundColor: "black" }}>
        {mountCamera && (
          <Camera
            style={styles.cameraContainer}
            type={type}
            ref={cameraRef}
            ratio={"16:9"}
            flashMode={flashMode}
            onCameraReady={() => setCameraIsReady(true)}
            // onFacesDetected={handleFacesDetected}
            faceDetectorSettings={{
              mode: FaceDetector.FaceDetectorMode.fast,
              detectLandmarks: FaceDetector.FaceDetectorLandmarks.all,
              runClassifications: FaceDetector.FaceDetectorClassifications.all,
              minDetectionInterval: 100,
              tracking: true,
            }}
          >
            {/* {getFaceDataView()} */}
            <TouchableOpacity
              onPress={() => setIsTakingPicture(false)}
              style={styles.closeButton}
            >
              <Ionicons name="close" size={30} color="red" />
            </TouchableOpacity>
            {cameraIsReady && (
              <View style={styles.buttonsHolder}>
                {flashMode ? (
                  <TouchableOpacity
                    onPress={() => setFlashMode(Camera.Constants.FlashMode.off)}
                  >
                    <Ionicons name="ios-flash-sharp" size={40} color="white" />
                  </TouchableOpacity>
                ) : (
                  <TouchableOpacity
                    onPress={() => setFlashMode(Camera.Constants.FlashMode.on)}
                  >
                    <Ionicons
                      name="ios-flash-off-sharp"
                      size={40}
                      color="white"
                    />
                  </TouchableOpacity>
                )}

                <View style={styles.shutterButton}>
                  <TouchableOpacity onPress={takePicture}>
                    <MaterialIcons
                      name="camera"
                      size={70}
                      color={captureButtonColor}
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  onPress={() => {
                    setType(
                      type === Camera.Constants.Type.back
                        ? Camera.Constants.Type.front
                        : Camera.Constants.Type.back
                    );
                  }}
                >
                  <Ionicons
                    name="camera-reverse-sharp"
                    size={40}
                    color="white"
                  />
                </TouchableOpacity>
              </View>
            )}
          </Camera>
        )}
      </View>
    );
  }

  return (
    <View
      style={{
        alignItems: "center",
      }}
    >
      <Header navigation={navigation} title={`Passport Application`} />
      <ScrollView
        contentContainerStyle={{ justifyContent: "center", height: "100%" }}
      >
        {isLoading && <ActivityLoader loadingText="Uploading images..." />}
        {capturedPhotos.selfiePhoto && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: capturedPhotos.selfiePhoto }}
              style={{ height: "100%", width: "100%" }}
            />
          </View>
        )}
        <TouchableOpacity
          onPress={() => {
            setMountCamera(true);
            setIsTakingPicture(true);
            setIsTakingSelfie(true);
          }}
          style={styles.buttonStyle}
        >
          <Text style={styles.buttonText}>Upload Selfie</Text>
        </TouchableOpacity>

        {capturedPhotos.idPhoto && (
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: capturedPhotos.idPhoto }}
              style={{ height: "100%", width: "100%" }}
            />
          </View>
        )}
        <TouchableOpacity
          onPress={() => {
            setMountCamera(true);
            setIsTakingPicture(true);
            setIsTakingSelfie(false);
          }}
          style={styles.buttonStyle}
        >
          <Text style={styles.buttonText}>Upload ID</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            if (!capturedPhotos.selfiePhoto || !capturedPhotos.idPhoto) {
              alert("You need to upload your selfie and ID");
            } else {
              uploadImageAsync(capturedPhotos);
            }
          }}
          style={styles.buttonStyle}
        >
          <Text style={styles.buttonText}>Next</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  bgImage: {
    height: "100%",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  buttonStyle: {
    height: 50,
    width: 250,
    backgroundColor: "#11408F",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
  },
  inputStyle: {
    height: 50,
    width: "80%",
    backgroundColor: "white",
    borderRadius: 5,
    marginTop: 10,
    paddingLeft: 10,
  },
  forgotText: {
    color: "white",
    marginTop: 28,
  },
  cameraContainer: {
    flex: 1,
    // width: SCREEN_WIDTH,
    alignItems: "center",
    justifyContent: "center",
  },

  buttonsHolder: {
    height: DEVICE_HEIGHT * 0.2,
    width: SCREEN_WIDTH,
    bottom: 0,
    // backgroundColor: "#fff",
    flexDirection: "row",
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  shutterButton: {
    height: "100%",
    width: "50%",
    // backgroundColor: "red",

    alignItems: "center",
    justifyContent: "center",
  },
  closeButton: {
    height: 40,
    width: 40,
    top: 40,
    right: 20,
    // backgroundColor: "#fff",
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  imageContainer: {
    height: DEVICE_HEIGHT * 0.3,
    width: DEVICE_HEIGHT * 0.3,
    backgroundColor: "black",
    marginTop: 20,
  },

  faces: {
    backgroundColor: "white",
    alignSelf: "stretch",
    alignItems: "center",
    justifyContent: "center",
    margin: 16,
  },
  faceDesc: {
    fontSize: 20,
  },
});
