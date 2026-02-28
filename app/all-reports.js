import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet
} from "react-native";
import { collection, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { db, auth } from "../firebase/firebase";

export default function AllReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "issues"), (snapshot) => {
      setReports(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    });

    return unsubscribe;
  }, []);

  const vote = async (item, value) => {
    const userId = auth.currentUser.uid;
    const previousVote = item.voters?.[userId] || 0;

    if (previousVote === value) return;

    const newVotes = item.votes - previousVote + value;

    await updateDoc(doc(db, "issues", item.id), {
      votes: newVotes,
      [`voters.${userId}`]: value
    });
  };

  return (
    <FlatList
      style={styles.container}
      data={reports}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.voteContainer}>
            <TouchableOpacity onPress={() => vote(item, 1)}>
              <Text style={styles.voteButton}>⬆️</Text>
            </TouchableOpacity>

            <Text style={styles.voteText}>{item.votes}</Text>

            <TouchableOpacity onPress={() => vote(item, -1)}>
              <Text style={styles.voteButton}>⬇️</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.content}>
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.description}>{item.description}</Text>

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
    backgroundColor: "#f4f6f9",
    padding: 10
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4
  },
  voteContainer: {
    alignItems: "center",
    marginRight: 15
  },
  voteButton: {
    fontSize: 22
  },
  voteText: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 6
  },
  content: {
    flex: 1
  },
  category: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 6
  },
  description: {
    fontSize: 14,
    color: "#555"
  },
  image: {
    height: 140,
    width: "100%",
    borderRadius: 10,
    marginTop: 10
  }
});