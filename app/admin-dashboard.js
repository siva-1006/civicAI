
// screens/AdminDashboardScreen.js
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet, Image, Picker, Alert } from "react-native";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function AdminDashboardScreen({ route }) {
  const { token, domain } = route.params;
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);


useEffect(() => {
  const q = query(
    collection(db, "issues"),
    where("category", "==", domain)
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    setReports(data);
  });

  return unsubscribe;
}, [domain]);

 const updateStatus = async (issueId, newStatus) => {
  await updateDoc(
    doc(db, "issues", issueId),
    {
      status: newStatus
    }
  );
};

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {/*item.imageUrl && <Image source={{ uri: item.imageUrl }} style={styles.image} />*/}
      <Text style={styles.category}>{item.category}</Text>
      <Text style={styles.description}>{item.description}</Text>
      <Text style={styles.location}>
    Location: {item.location?.latitude}, {item.location?.longitude}
</Text>
      <Text>Status: {item.status}</Text>
      <Picker
        selectedValue={item.status}
        style={styles.picker}
        onValueChange={(value) => updateStatus(item.id, value)}
      >
        <Picker.Item label="Pending" value="Pending" />
        <Picker.Item label="In Progress" value="In Progress" />
        <Picker.Item label="Resolved" value="Resolved" />
      </Picker>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{domain} Issues</Text>
      <FlatList
        data={reports}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No {domain} issues found.</Text>}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontWeight: "bold", fontSize: 20, marginBottom: 10, marginTop: 60 },
  card: { backgroundColor: "#fff", borderRadius: 10, margin: 10, padding: 10, elevation: 2 },
  description: { fontSize: 14, color: "#333", marginBottom: 6 },
  location: { fontSize: 14, color: "#555", marginBottom: 6 },
  image: { width: "100%", height: 150, borderRadius: 8, marginBottom: 10 },
  picker: { width: "80%" },
});
