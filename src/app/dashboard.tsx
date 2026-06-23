import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function DashboardScreen() {
  const {
    name,
    course,
    exam,
    subject,
    year,
  } = useLocalSearchParams();

  return (<ScrollView contentContainerStyle={styles.container}> <View style={styles.card}> <Text style={styles.welcome}>
    Welcome {name} 👋 </Text>

    <Text style={styles.subtitle}>
      Your Preparation Dashboard
    </Text>

    <View style={styles.infoCard}>
      <Text style={styles.label}>Course</Text>
      <Text style={styles.value}>{course}</Text>
    </View>

    <View style={styles.infoCard}>
      <Text style={styles.label}>Exam</Text>
      <Text style={styles.value}>{exam}</Text>
    </View>

    <View style={styles.infoCard}>
      <Text style={styles.label}>Subject</Text>
      <Text style={styles.value}>{subject}</Text>
    </View>

    <View style={styles.infoCard}>
      <Text style={styles.label}>Target Year</Text>
      <Text style={styles.value}>{year}</Text>
    </View>
  </View>
  </ScrollView>


);
}

const styles = StyleSheet.create({
container: {
flexGrow: 1,
justifyContent: "center",
alignItems: "center",
padding: 20,
backgroundColor: "#F5F7FB",
},

card: {
width: "100%",
maxWidth: 600,
backgroundColor: "#FFFFFF",
borderRadius: 24,
padding: 24,
shadowColor: "#000",
shadowOpacity: 0.1,
shadowRadius: 10,
elevation: 4,
},

welcome: {
fontSize: 30,
fontWeight: "800",
color: "#111827",
},

subtitle: {
marginTop: 8,
marginBottom: 24,
fontSize: 16,
color: "#6B7280",
},

infoCard: {
marginBottom: 16,
padding: 16,
borderRadius: 12,
backgroundColor: "#F9FAFB",
borderWidth: 1,
borderColor: "#E5E7EB",
},

label: {
fontSize: 14,
color: "#6B7280",
marginBottom: 4,
},

value: {
fontSize: 18,
fontWeight: "700",
color: "#111827",
},
});
