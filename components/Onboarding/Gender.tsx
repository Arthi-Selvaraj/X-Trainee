import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  Image,
} from "react-native";
import { router } from "expo-router";
import Colors from "../../constants/Colors";
import Button from "../../components/Button";

const Gender = () => {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? "light"];
  const [selectedGender, setSelectedGender] = useState<string | null>(null);

  const handleNext = () => {
    if (selectedGender) {
      console.log("Selected Gender:", selectedGender);
      router.push("/"); 
    } else {
      alert("Please select your gender");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.title, { color: theme.text }]}>What's your gender?</Text>

      <View style={styles.optionContainer}>
        {/* Male */}
        <TouchableOpacity
          style={styles.option}
          onPress={() => setSelectedGender("Male")}
        >
          <View
            style={[
              styles.circle,
              selectedGender === "Male" && styles.circleSelected,
            ]}
          />
          <Image
            source={require("../../assets/images/male.png")} 
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.optionText}>MALE</Text>
        </TouchableOpacity>

        {/* Female */}
        <TouchableOpacity
          style={styles.option}
          onPress={() => setSelectedGender("Female")}
        >
          <View
            style={[
              styles.circle,
              selectedGender === "Female" && styles.circleSelected,
            ]}
          />
          <Image
            source={require("../../assets/images/female.png")} 
            style={styles.image}
            resizeMode="contain"
          />
          <Text style={styles.optionText}>FEMALE</Text>
        </TouchableOpacity>
      </View>

      {/* Reusable Button */}
      <Button title="Next" onPress={handleNext} />
    </View>
  );
};

export default Gender;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 30,
    fontWeight: "700",
    textAlign: "center",
  },
  optionContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginBottom: 40,
  },
  option: {
    alignItems: "center",
    justifyContent: "flex-end",
  },
  image: {
    width: 120,
    height: 250,
    marginBottom: 10,
  },
  circle: {
    position: "absolute",
    bottom: 30,
    width: 100,
    height: 40,
    borderRadius: 50,
    backgroundColor: "#e0e0e0",
    zIndex: -1,
  },
  circleSelected: {
    backgroundColor: "#00BFFF", 
  },
  optionText: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 5,
  },
});
