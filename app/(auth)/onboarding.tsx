import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Animated,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";

import MaleImg from "../../assets/images/male.png";
import FemaleImg from "../../assets/images/female.png";

const { width } = Dimensions.get("window");

export default function OnboardingQuiz() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const router = useRouter();

  const totalScreens = 9;

  const handleAnswer = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
  };

  const goToNextSlide = () => {
    if (currentIndex < totalScreens - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    }
  };

  const goToPrevSlide = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      scrollViewRef.current?.scrollTo({
        x: prevIndex * width,
        animated: true,
      });
      setCurrentIndex(prevIndex);
    }
  };

  const onScroll = (event: any) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    if (slideIndex !== currentIndex) {
      setCurrentIndex(slideIndex);
    }
  };

  // Progress Bar Component
  const ProgressBar = () => {
    return (
      <View style={styles.progressContainer}>
        <TouchableOpacity
          style={[styles.backButton, currentIndex === 0 && styles.disabledButton]}
          onPress={goToPrevSlide}
          disabled={currentIndex === 0}
        >
          <Text style={[styles.backButtonText, currentIndex === 0 && styles.disabledText]}>
            ←
          </Text>
        </TouchableOpacity>

        <View style={styles.progressBarContainer}>
          {Array.from({ length: totalScreens }, (_, index) => (
            <View
              key={index}
              style={[
                styles.progressSegment,
                index === currentIndex
                  ? styles.progressSegmentActive
                  : styles.progressSegmentInactive,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.skipButton}>
          <Text style={styles.skipButtonText}>Skip</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ProgressBar />
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        style={styles.scrollContainer}
      >
        {/* GENDER SCREEN */}
        <View style={[styles.container, { width }]}>
          <Text style={styles.title}>What's your gender?</Text>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(e.nativeEvent.contentOffset.x / width);
              handleAnswer("gender", index === 0 ? "male" : "female");
            }}
          >
            {/* Male */}
            <View style={[styles.genderSlide, { width }]}>
              <View style={styles.genderWrapper}>
                <View style={styles.ellipse} />
                <Animated.Image
                  source={MaleImg}
                  style={styles.genderPic}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.genderLabel}>MALE</Text>
            </View>

            {/* Female */}
            <View style={[styles.genderSlide, { width }]}>
              <View style={styles.genderWrapper}>
                <View style={styles.ellipse} />
                <Animated.Image
                  source={FemaleImg}
                  style={styles.genderPic}
                  resizeMode="contain"
                />
              </View>
              <Text style={styles.genderLabel}>FEMALE</Text>
            </View>
          </ScrollView>

          {answers.gender && (
            <TouchableOpacity style={styles.nextButton} onPress={goToNextSlide}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Other Question Screens */}
        <QuestionScreen
          question="What is your age group?"
          options={["Under 18", "18–24", "25–34", "35–44", "45+"]}
          onSelect={(val: string) => handleAnswer("age", val)}
          selected={answers.age}
          onNext={goToNextSlide}
          width={width}
        />

        <QuestionScreen
          question="Please choose your focus areas"
          options={["Full Body", "Arms", "Chest", "Abs", "Leg"]}
          onSelect={(val: string) => handleAnswer("focus", val)}
          selected={answers.focus}
          onNext={goToNextSlide}
          width={width}
        />

        <QuestionScreen
          question="What are your main fitness goals?"
          options={["Weight Lose", "Gain Muscle", "Stay Active"]}
          onSelect={(val: string) => handleAnswer("goal", val)}
          selected={answers.goal}
          onNext={goToNextSlide}
          width={width}
        />

        <QuestionScreen
          question="What motivates you the most?"
          options={[
            "Seeing visible results",
            "Competing with others",
            "Achieving personal goals",
            "Feeling strong",
          ]}
          onSelect={(val: string) => handleAnswer("motivation", val)}
          selected={answers.motivation}
          onNext={goToNextSlide}
          width={width}
        />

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
          onNext={goToNextSlide}
          width={width}
        />

        <QuestionScreen
          question="Where do you prefer to train?"
          options={["At home", "At the gym", "Outdoors", "Anywhere – I'm flexible"]}
          onSelect={(val: string) => handleAnswer("location", val)}
          selected={answers.location}
          onNext={goToNextSlide}
          width={width}
        />

        <QuestionScreen
          question="Do you have any injuries or health conditions?"
          options={["Yes", "No"]}
          onSelect={(val: string) => handleAnswer("health", val)}
          selected={answers.health}
          onNext={goToNextSlide}
          width={width}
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
          onNext={goToNextSlide}
          width={width}
        />

        {/* HEIGHT & WEIGHT */}
        <View style={[styles.container, { width }]}>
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
            style={styles.finishButton}
            onPress={() => {
              console.log("Final Answers:", answers);
              router.push("../plan-ready");
            }}
          >
            <Text style={styles.finishButtonText}>Finish</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Reusable Question Screen
function QuestionScreen({
  question,
  options,
  onSelect,
  selected,
  onNext,
  width,
}: {
  question: string;
  options: string[];
  onSelect: (val: string) => void;
  selected?: string;
  onNext?: () => void;
  width: number;
}) {
  return (
    <View style={[styles.container, { width }]}>
      <Text style={styles.title}>{question}</Text>
      <View style={{ width: "100%" }}>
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

      {selected && onNext && (
        <TouchableOpacity style={styles.nextButton} onPress={onNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContainer: {
    flex: 1,
  },
  backButtonText: {
    fontSize: 30,
    color: "#000",
    fontWeight: "bold",
    
    
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 30,
  },
  backButton: { padding: 8 },
  disabledButton: { opacity: 0.3 },
  disabledText: { color: "#ccc" },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    marginHorizontal: 10,
  },
  progressSegment: {
    height: 6,
    borderRadius: 3,
    marginHorizontal: 3,
    flex: 1,
  },
  progressSegmentActive: {
    backgroundColor: "#00BFFF",
  },
  progressSegmentInactive: {
    backgroundColor: "#d0d0d0",
  },
  skipButton: { padding: 8 },
  skipButtonText: {
    fontSize: 18,
    color: "#000",
    fontWeight: "600",
  },

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 40,
    color: "#333",
    fontFamily: "Montserrat-SemiBold",
  },

  // Gender carousel
  genderSlide: {
    justifyContent: "center",
    alignItems: "center",
  },
  genderWrapper: {
    alignItems: "center",
    justifyContent: "flex-end",
    height: 350,
  },
  ellipse: {
    width: 100,
    height: 100,
    backgroundColor: "#00BFFF",
    borderRadius: 90,
    position: "absolute",
    bottom: 0,
  },
  genderPic: {
    width: 200,
    height: 300,
    zIndex: 2,
    marginTop: 20,
  },
  genderLabel: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    color: "#333",
  },

  nextButton: {
    backgroundColor: "#00BFFF",
    paddingVertical: 12,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
    marginTop: 30,
  },
  nextButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    fontFamily: "OpenSans-Regular",
  },

  option: {
    paddingVertical: 14,
    borderRadius: 8,
    marginVertical: 6,
    width: "100%",
    alignItems: "center",
    backgroundColor: "white",
  },
  optionSelected: {
    backgroundColor: "#00BFFF",
  },
  optionText: {
    fontSize: 16,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 15,
    marginVertical: 10,
    width: "90%",
    backgroundColor: "white",
    fontSize: 16,
  },
  finishButton: {
    backgroundColor: "#00BFFF",
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    marginTop: 20,
    width: "90%",
    alignItems: "center",
  },
  finishButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
  },
});
