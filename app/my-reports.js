/*import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Image } from "react-native";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebase/firebase";

export default function MyReports() {

  const [reports, setReports] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "issues"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReports(snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })));
    });

    return unsubscribe;
  }, []);

  return (
    <FlatList
      data={reports}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <View style={{ padding: 10 }}>
         

          <Text>{item.category}</Text>
          <Text>Status: {item.status}</Text>
        </View>
      )}
    />
  );
}

//<Image source={{ uri: item.imageUrl }} style={{ height: 100 }} />

*/

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet
} from "react-native";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db, auth } from "../firebase/firebase";

export default function MyReports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "issues"),
      where("userId", "==", auth.currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setReports(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data()
        }))
      );
    });

    return unsubscribe;
  }, []);

  return (
    <FlatList
      style={styles.container}
      data={reports}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.content}>
            <Text style={styles.category}>{item.category}</Text>

            <Text
              style={[
                styles.status,
                item.status === "Closed"
                  ? styles.closed
                  : item.status === "Pending"
                  ? styles.pending
                  : styles.open
              ]}
            >
              Status: {item.status}
            </Text>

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
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4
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
  status: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 5
  },
  open: {
    color: "#27ae60"
  },
  pending: {
    color: "#f39c12"
  },
  closed: {
    color: "#e74c3c"
  },
  image: {
    height: 140,
    width: "100%",
    borderRadius: 10,
    marginTop: 10
  }
});