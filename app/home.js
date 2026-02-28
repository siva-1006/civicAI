// screens/HomeScreen.js

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>

        {/* Scrollable Content */}
        <ScrollView contentContainerStyle={styles.scrollContent}>

          {/* Logo Section */}
          <View style={styles.logo}>
            <Image source={require("../assets/logo.png")} style={styles.logoImage} />
            <Text style={styles.appName}>CivicAI</Text>
          </View>

          {/* Cards */}
          <View style={styles.cards}>
            <TouchableOpacity style={styles.card} onPress={() => router.push("/report")}>
              <Image source={require("../assets/report.webp")} style={styles.cardImage} />
              <Text style={styles.cardText}>Report an Issue</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card} onPress={() => router.push("/my-reports")}>
              <Image source={require("../assets/mysummit.webp")} style={styles.cardImage} />
              <Text style={styles.cardText}>My Submitted Issue</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card} onPress={() => router.push("/issues")}>
              <Image source={require("../assets/status.webp")} style={styles.cardImage} />
              <Text style={styles.cardText}>All Submitted Issues</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => Alert.alert("Coming Soon", "Community Leaderboard coming soon")}
            >
              <Image source={require("../assets/comm.webp")} style={styles.cardImage} />
              <Text style={styles.cardText}>Leaderboard</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.card} onPress={() => router.push("/settings")}>
              <Image source={require("../assets/settings.webp")} style={styles.cardImage} />
              <Text style={styles.cardText}>Settings</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>

        {/* Bottom Navigation Bar */}
        <View style={styles.bottomBar}>
          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/home")}>
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/map")}>
            <Text style={styles.navText}>Map</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navBtn} onPress={() => router.push("/dummy")}>
            <Text style={styles.navText}>More</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },

  container: {
    flex: 1,
    justifyContent: "space-between",
  },

  scrollContent: {
    paddingBottom: 20,
  },

  logo: {
    marginTop: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  logoImage: {
    width: 60,
    height: 60,
    marginRight: 10,
  },

  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2680D9",
  },

  cards: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    marginTop: 30,
  },

  card: {
    width: "40%",
    backgroundColor: "#fff",
    borderRadius: 15,
    elevation: 4,
    margin: 10,
    alignItems: "center",
    padding: 15,
  },

  cardImage: {
    width: 70,
    height: 70,
    marginBottom: 10,
  },

  cardText: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
  },

  /* Bottom Bar */
  bottomBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderColor: "#ddd",
  },

  navBtn: {
    padding: 10,
  },

  navText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2e7d32",
  },
});