import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import { supabase } from "../lib/supabase";


const courseData = {
  "M.Tech": {
    exams: ["GATE", "CUET PG"],
    subjects: ["Computer Science", "Electronics", "Mechanical"],
  },
  "M.Sc": {
    exams: ["IIT JAM", "CUET PG"],
    subjects: ["Chemistry", "Physics", "Mathematics"],
  },
  MBA: {
    exams: ["CAT", "XAT"],
    subjects: ["Business Studies"],
  },
  MCA: {
    exams: ["NIMCET"],
    subjects: ["Computer Science"],
  },
};

export default function OnboardingScreen() {
  const [name, setName] = useState("");

  const [course, setCourse] = useState("");
  const [exam, setExam] = useState("");
  const [subject, setSubject] = useState("");
  const [year, setYear] = useState("");

  const years = ["2027", "2028", "2029"];

  const handleContinue = async () => {
    try {
      const { error } = await supabase
        .from("users")
        .insert([
          {
            name,
            course,
            exam,
            subject,
            target_year: year,
          },
        ]);

      if (error) {
        console.log(error);
        alert("Failed to save user");
        return;
      }

      router.push({
        pathname: "/dashboard",
        params: {
          name,
          course,
          exam,
          subject,
          year,
        },
      });
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <View style={styles.stepBadge}>
          <Text style={styles.stepBadgeText}>
            Step 2 of 3
          </Text>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressActive} />
          <View style={styles.progressActive} />
          <View style={styles.progressInactive} />
        </View>

        <Text style={styles.heading}>
          Tell us about your preparation journey
        </Text>

        <Text style={styles.subHeading}>
          We'll personalize your experience based on your goals and exam
          preparation.
        </Text>

        <Text style={styles.label}>Full Name</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
          style={styles.input}
        />

        {/* COURSE */}

        <Text style={styles.sectionTitle}>Select Course</Text>

        <View style={styles.optionContainer}>
          {Object.keys(courseData).map((item) => (
            <TouchableOpacity
              key={item}
              style={[
                styles.optionCard,
                course === item && styles.selectedCard,
              ]}
              onPress={() => {
                setCourse(item);
                setExam("");
                setSubject("");
              }}
            >
              <Text
                style={[
                  styles.optionText,
                  course === item && styles.selectedText,
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* EXAM */}

        {course && (
          <>
            <Text style={styles.sectionTitle}>Select Exam</Text>

            <View style={styles.optionContainer}>
              {courseData[
                course as keyof typeof courseData
              ].exams.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.optionCard,
                    exam === item && styles.selectedCard,
                  ]}
                  onPress={() => setExam(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      exam === item && styles.selectedText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* SUBJECT */}

        {exam && (
          <>
            <Text style={styles.sectionTitle}>Choose Subject</Text>

            <View style={styles.optionContainer}>
              {courseData[
                course as keyof typeof courseData
              ].subjects.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.optionCard,
                    subject === item && styles.selectedCard,
                  ]}
                  onPress={() => setSubject(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      subject === item && styles.selectedText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* TARGET YEAR */}

        {subject && (
          <>
            <Text style={styles.sectionTitle}>Target Year</Text>

            <View style={styles.optionContainer}>
              {years.map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.optionCard,
                    year === item && styles.selectedCard,
                  ]}
                  onPress={() => setYear(item)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      year === item && styles.selectedText,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </>
        )}

        {/* BUTTON */}

        {year && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Continue</Text>
          </TouchableOpacity>
        )}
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
    maxWidth: 650,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },

  stepText: {
    color: "#2563EB",
    fontWeight: "600",
  },

  progressContainer: {
    flexDirection: "row",
    marginTop: 12,
    marginBottom: 20,
    gap: 8,
  },
  stepBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#DBEAFE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 12,
  },

  stepBadgeText: {
    color: "#2563EB",
    fontWeight: "600",
    fontSize: 12,
  },

  progressActive: {
    flex: 1,
    height: 8,
    borderRadius: 8,
    backgroundColor: "#2563EB",
  },

  progressInactive: {
    flex: 1,
    height: 8,
    borderRadius: 8,
    backgroundColor: "#E5E7EB",
  },

  heading: {
    fontSize: 34,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 10,
  },

  subHeading: {
    fontSize: 16,
    color: "#6B7280",
    marginBottom: 24,
    lineHeight: 24,
  },

  label: {
    fontWeight: "600",
    marginBottom: 8,
    color: "#374151",
  },

  input: {
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 20,
    marginBottom: 12,
    color: "#111827",
  },

  optionContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  optionCard: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
  },

  selectedCard: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  optionText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#374151",
  },

  selectedText: {
    color: "#FFFFFF",
  },

  continueButton: {
    marginTop: 30,
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  continueText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },
});