// screens/SettingsScreen.js

import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";
import { useRouter } from "expo-router";
const router=useRouter();

export default function SettingsScreen({ navigation }) {

  async function handleLogout() {
    Alert.alert(
      "Confirm Logout",
      "Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await signOut(auth);
            router.replace("login");
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.navigate("admin-login")}
      >
        <Text style={styles.buttonText}>Admin Portal Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  button: {
    backgroundColor: "#c52d2f",
    padding: 15,
    borderRadius: 8,
    width: "80%",
    marginVertical: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});