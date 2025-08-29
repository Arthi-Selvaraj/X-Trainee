// OnboardingQuiz.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Animated,
} from "react-native";
import Swiper from "react-native-swiper"; 
import { Ionicons } from "@expo/vector-icons";

export default function OnboardingQuiz() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [genderAnim] = useState(new Animated.Value(0)); 

  const handleAnswer = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
  };

  const animateGender = () => {
    Animated.sequence([
      Animated.timing(genderAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(genderAnim, {
        toValue: 0,
        friction: 3,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <Swiper loop={false} showsButtons={false} dotColor="#ccc" activeDotColor="#007bff">
      {/* GENDER SCREEN */}
      <View style={styles.container}>
        <Text style={styles.title}>Choose Your Gender</Text>
        <View style={styles.genderRow}>
          <TouchableOpacity
            onPress={() => {
              handleAnswer("gender", "male");
              animateGender();
            }}
          >
            <Animated.Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/147/147144.png",
              }}
              style={[
                styles.genderPic,
                answers.gender === "male" && {
                  borderColor: "blue",
                  borderWidth: 3,
                },
                {
                  transform: [
                    {
                      scale: genderAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2],
                      }),
                    },
                  ],
                },
              ]}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              handleAnswer("gender", "female");
              animateGender();
            }}
          >
            <Animated.Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/147/147142.png",
              }}
              style={[
                styles.genderPic,
                answers.gender === "female" && {
                  borderColor: "pink",
                  borderWidth: 3,
                },
                {
                  transform: [
                    {
                      scale: genderAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.2],
                      }),
                    },
                  ],
                },
              ]}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* FOCUS AREAS */}
      <QuestionScreen
        question="Please choose your focus areas"
        options={["Full Body", "Arms", "Chest", "Abs", "Leg"]}
        onSelect={(val: string) => handleAnswer("focus", val)}
        selected={answers.focus}
      />

      {/* FITNESS GOALS */}
      <QuestionScreen
        question="What are your main fitness goals?"
        options={["Weight Lose", "Gain Muscle", "Stay Active"]}
        onSelect={(val: string) => handleAnswer("goal", val)}
        selected={answers.goal}
      />

      {/* MOTIVATION */}
      <QuestionScreen
        question="What motivates you the most?"
        options={[
          "Seeing visible results",
          "Competing with others",
          "Achieving personal",
          "Feeling strong",
        ]}
        onSelect={(val: string) => handleAnswer("motivation", val)}
        selected={answers.motivation}
      />

      {/* WORKOUT FREQUENCY */}
      <QuestionScreen
        question="How often do you currently work out?"
        options={[
          "I'm a beginner",
          "1–2 days/week",
          "3–4 days/week",
          "5+ days/week",
        ]}
        onSelect={(val: string) => handleAnswer("frequency", val)}
        selected={answers.frequency}
      />

      
      <QuestionScreen
        question="Where do you prefer to train?"
        options={[
          "At home",
          "At the gym",
          "Outdoors",
          "Anywhere – I’m flexible",
        ]}
        onSelect={(val: string) => handleAnswer("location", val)}
        selected={answers.location}
      />

      
      <QuestionScreen
        question="Do you have any injuries or health conditions?"
        options={["Yes", "No"]}
        onSelect={(val: string) => handleAnswer("health", val)}
        selected={answers.health}
      />

      
      <QuestionScreen
        question="How much time can you commit to training each day?"
        options={[
          "Under 15 minutes",
          "15–30 minutes",
          "30–45 minutes",
          "1 hour or more",
        ]}
        onSelect={(val: string) => handleAnswer("time", val)}
        selected={answers.time}
      />

      
      <View style={styles.container}>
        <Text style={styles.title}>Enter Your Details</Text>
        <TextInput
          placeholder="Height (cm)"
          keyboardType="numeric"
          style={styles.input}
          onChangeText={(val: string) => handleAnswer("height", val)}
        />
        <TextInput
          placeholder="Weight (kg)"
          keyboardType="numeric"
          style={styles.input}
          onChangeText={(val: string) => handleAnswer("weight", val)}
        />
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => console.log("Final Answers:", answers)}
        >
          <Text style={styles.btnText}>Finish</Text>
        </TouchableOpacity>
      </View>
    </Swiper>
  );
}

// Reusable Question Screen
function QuestionScreen({
  question,
  options,
  onSelect,
  selected,
}: {
  question: string;
  options: string[];
  onSelect: (val: string) => void;
  selected?: string;
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{question}</Text>
      {options.map((opt, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.option, selected === opt && styles.optionSelected]}
          onPress={() => onSelect(opt)}
        >
          <Text style={[styles.optionText, selected === opt && { color: "white" }]}>
            {opt}
          </Text>
        </TouchableOpacity>
      ))}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  genderRow: { flexDirection: "row", justifyContent: "space-around", width: "100%" },
  genderPic: { width: 120, height: 120, borderRadius: 60, margin: 10 },
  option: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    marginVertical: 8,
    width: "80%",
    alignItems: "center",
  },
  optionSelected: { backgroundColor: "#007bff", borderColor: "#007bff" },
  optionText: { fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
    width: "80%",
    textAlign: "center",
  },
  nextBtn: { marginTop: 20, backgroundColor: "#007bff", padding: 15, borderRadius: 10 },
  btnText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
