// ALL SUBMITTED ISSUES PAGE

import { collection, doc, onSnapshot, updateDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  Linking,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { auth, db } from "../firebase/firebase";

export default function AllReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "issues"), (snapshot) => {
      setReports(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });

    return unsubscribe;
  }, []);

  const vote = async (item, value) => {
    const userId = auth.currentUser?.uid;
    if (!userId) return;

    const previousVote = item.voters?.[userId] || 0;

    if (previousVote === value) return;

    const newVotes = item.votes - previousVote + value;

    await updateDoc(doc(db, "issues", item.id), {
      votes: newVotes,
      [`voters.${userId}`]: value,
    });
  };

  const openMap = (lat, lng) => {
    Linking.openURL(`https://www.google.com/maps?q=${lat},${lng}`);
  };

  return (
    <FlatList
      style={styles.container}
      data={reports}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          
          {/* Vote Section */}
          <View style={styles.voteContainer}>
            <TouchableOpacity onPress={() => vote(item, 1)}>
              <Text style={styles.voteButton}>⬆️</Text>
            </TouchableOpacity>

            <Text style={styles.voteText}>{item.votes || 0}</Text>

            <TouchableOpacity onPress={() => vote(item, -1)}>
              <Text style={styles.voteButton}>⬇️</Text>
            </TouchableOpacity>
          </View>

          {/* Content Section */}
          <View style={styles.content}>
            <Text style={styles.category}>{item.category}</Text>

            <Text style={styles.description}>
              {item.description}
            </Text>

            {/* Location */}
            {item.location && (
              <TouchableOpacity
                style={styles.locationBox}
                onPress={() =>
                  openMap(
                    item.location.latitude,
                    item.location.longitude
                  )
                }
              >
                <Text style={styles.locationText}>
                  📍 {item.location.latitude.toFixed(4)},{" "}
                  {item.location.longitude.toFixed(4)}
                </Text>
                <Text style={styles.mapHint}>Tap to open in Maps</Text>
              </TouchableOpacity>
            )}

            {/* Image */}
            {item.imageUrl && (
              <Image
                source={{ uri: item.imageUrl }}
                style={styles.image}
                resizeMode="cover"
              />
            )}
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f2f4f8",
    padding: 12,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 18,
    flexDirection: "row",
    elevation: 5,
  },

  voteContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },

  voteButton: {
    fontSize: 24,
  },

  voteText: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 6,
    color: "#2c3e50",
  },

  content: {
    flex: 1,
  },

  category: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#1e88e5",
    marginBottom: 6,
  },

  description: {
    fontSize: 14,
    color: "#444",
    marginBottom: 10,
  },

  locationBox: {
    backgroundColor: "#eef3f9",
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },

  locationText: {
    fontSize: 13,
    color: "#333",
  },

  mapHint: {
    fontSize: 11,
    color: "#777",
  },

  image: {
    height: 160,
    width: "100%",
    borderRadius: 12,
  },
});