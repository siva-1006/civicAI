// app/report.js

import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";
//import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { auth, db } from "../firebase/firebase";

const ML_URL = "http://10.40.32.126:8000/predict";

export default function Report() {
  const router = useRouter();

  const uploadToImageKit = async (uri) => {
  try {
    // 1️⃣ Get authentication from Flask
    const authResponse = await axios.get("http://YOUR_PC_IP:8000/auth");

    const { signature, expire, token } = authResponse.data;

    // 2️⃣ Convert image to base64
    const response = await fetch(uri);
    const blob = await response.blob();

    const reader = new FileReader();

    return new Promise((resolve, reject) => {
      reader.onloadend = async () => {
        const base64data = reader.result.split(",")[1];

        try {
          const uploadResponse = await axios.post(
            "https://upload.imagekit.io/api/v1/files/upload",
            {
              file: base64data,
              fileName: `issue_${Date.now()}.jpg`,
              signature: signature,
              expire: expire,
              token: token,
              publicKey: "your_public_key"
            }
          );

          resolve(uploadResponse.data.url);
        } catch (err) {
          reject(err);
        }
      };

      reader.readAsDataURL(blob);
    });

  } catch (error) {
    console.log("ImageKit upload error:", error);
    alert("Image upload failed");
  }
};
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("None");
  const [prediction, setPrediction] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState(null);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;

    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
  };

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      runML(result.assets[0].uri);
    }
  };

  const captureImage = async () => {
    let result = await ImagePicker.launchCameraAsync({
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      runML(result.assets[0].uri);
    }
  };

  const runML = async (uri) => {
  const formData = new FormData();
  formData.append("file", {
    uri,
    name: "photo.jpg",
    type: "image/jpeg",
  });

  const res = await fetch(ML_URL, {
    method: "POST",
    body: formData,
  });

  const json = await res.json();

  const resultText = `${json.label} (${(json.confidence * 100).toFixed(1)}%)`;

  setPrediction(resultText);
  setCategory(json.label);

  setDescription(`AI detected: ${resultText}`);
};
//  const submitReport = async () => {
//    if (!image || !location) {
//      Alert.alert("Missing data");
//      return;
//    }
//
//    const response = await fetch(image);
//    const blob = await response.blob();
//
//    const imageRef = ref(storage, `issues/${Date.now()}.jpg`);
//    await uploadBytes(imageRef, blob);
//    const imageUrl = await getDownloadURL(imageRef);
//
//    await addDoc(collection(db, "issues"), {
//      userId: auth.currentUser.uid,
//      description,
//      category,
//      modelPrediction: prediction,
//      status: "Pending",
//      imageUrl,
//      location,
//      votes: 0,
//      voters: {},
//      createdAt: serverTimestamp(),
//    });
//
//    Alert.alert("Report submitted!");
//    router.replace("/home");
//  };
//


const submitReport = async () => {
  try {
    if (!location) {
      Alert.alert("Location not available");
      return;
    }

    if (!image) {
      alert("Select image first");
      return;
    }
    const imageUrl = await uploadToImageKit(image);
    const finalDescription = `
User Description: ${description}


AI Prediction: ${prediction}
    `;

    await addDoc(collection(db, "issues"), {
      userId: auth.currentUser.uid,
      description: finalDescription,
      category: category || "Unknown",
      modelPrediction: prediction || "Not available",
      status: "Pending",
      location: location,
      latitude: location.latitude,
      longitude: location.longitude,
      imageUrl: imageUrl,
      votes: 0,
      voters: {},
      createdAt: serverTimestamp(),

       
    });

    Alert.alert("Report submitted successfully!", `Longitude: ${location.longitude}, Latitude: ${location.latitude}`);
    
    router.replace("/home");

  } catch (error) {
    console.log("Submit error:", error);
    Alert.alert("Error submitting report");
  }
};
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Report an Issue</Text>

      <View style={styles.imageBox}>
        {image ? (
          <Image source={{ uri: image }} style={styles.image} />
        ) : (
          <Text style={styles.noPhoto}>No Photo</Text>
        )}
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={captureImage}>
        <Text style={styles.btnText}>Capture Photo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.secondaryBtn} onPress={pickImage}>
        <Text style={styles.btnText}>Upload from Gallery</Text>
      </TouchableOpacity>

      <Text style={styles.label}>Detected / Choose problem</Text>
      <View style={styles.inputBox}>
        <Text style={styles.predictionText}>
          {prediction || category}
        </Text>
      </View>

      <TextInput
        placeholder="Description"
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Location</Text>

      {location && (
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: location.latitude,
              longitude: location.longitude,
              latitudeDelta: 0.01,
              longitudeDelta: 0.01,
            }}
          >
            <Marker coordinate={location} />
          </MapView>
        </View>
      )}

      <TouchableOpacity style={styles.submitBtn} onPress={submitReport}>
        <Text style={styles.submitText}>Submit Report</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f4f6f9",
    flexGrow: 1,
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#222",
  },

  imageBox: {
    height: 180,
    borderRadius: 15,
    backgroundColor: "#e6e9ef",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },

  noPhoto: {
    color: "#888",
    fontSize: 16,
  },

  primaryBtn: {
    backgroundColor: "#4a90e2",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
  },

  secondaryBtn: {
    backgroundColor: "#5a9bd5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 15,
  },

  btnText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },

  label: {
    fontWeight: "600",
    marginBottom: 6,
    color: "#333",
  },

  inputBox: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },

  predictionText: {
    fontSize: 16,
    color: "#444",
  },

  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },

  mapContainer: {
    borderRadius: 15,
    overflow: "hidden",
    marginBottom: 20,
  },

  map: {
    height: 180,
  },

  submitBtn: {
    backgroundColor: "#2e7d32",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    elevation: 4,
  },

  submitText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});