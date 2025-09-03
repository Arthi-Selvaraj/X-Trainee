import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Svg, { Circle } from "react-native-svg";

export default function PlanReadyScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState(0);
  const targetProgress = 26; // your target progress %

  // Animate the progress circle
  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += 1;
      if (current > targetProgress) {
        clearInterval(interval);
      } else {
        setProgress(current);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);

  const size = 160; // bigger circle
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (circumference * progress) / 100;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Plan is ready!</Text>
      <Text style={styles.subtitle}>
        We have selected this plan that suits you {"\n"} best
      </Text>

      {/* Card */}
      <View style={styles.card}>
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>24/7 Fitness Challenge</Text>
          <Text style={styles.cardDesc}>
            Start your body-toning journey to target all muscle groups and build
            your dream body in 4 weeks!
          </Text>
          <TouchableOpacity style={styles.joinBtn}>
            <Text style={styles.joinText}>Join Now</Text>
          </TouchableOpacity>
        </View>

        <Image
          source={{
            uri: "https://images.pexels.com/photos/3837781/pexels-photo-3837781.jpeg",
          }}
          style={styles.cardImg}
        />
      </View>

      {/* Circular Progress */}
      <View style={styles.progressWrapper}>
        <Svg width={size} height={size}>
          <Circle
            stroke="#eee"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <Circle
            stroke="#00BFFF"
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </Svg>
        <Text style={styles.percent}>{progress}%</Text>
      </View>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.startBtn}
        onPress={() => router.push("/(tabs)")}
      >
        <Text style={styles.startText}>Start Now</Text>
      </TouchableOpacity>

<TouchableOpacity onPress={() => router.push("/(tabs)")}>
  <Text style={styles.link}>Go to Homepage</Text>
</TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 26, fontFamily: "Montserrat-SemiBold", marginTop: 70, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#000", textAlign: "center", marginVertical: 10, fontFamily: "OpenSans-Regular" },
  card: {
    flexDirection: "row",
    backgroundColor: "#00BFFF",
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
    alignItems: "center",
  },
  cardTitle: { fontSize: 18, fontFamily: "Montserrat-SemiBold", color: "#fff", marginBottom: 8 },
  cardDesc: { fontSize: 14, color: "#fff", marginBottom: 10, fontFamily: "OpenSans-Regular" },
  cardImg: { width: 100, height: 100, borderRadius: 10 },
  joinBtn: {
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignSelf: "flex-start",
  },
  joinText: { color: "#00BFFF", fontFamily: "Montserrat-SemiBold" },

  // Progress styles
  progressWrapper: {
    marginVertical: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  percent: {
    position: "absolute",
    fontSize: 22,
    fontFamily: "Montserrat-SemiBold",
    color: "#00BFFF",
    textAlign: "center",
  },

  startBtn: {
    backgroundColor: "#00BFFF",
    paddingVertical: 12,
    paddingHorizontal: 120,
    borderRadius: 5,
    marginBottom: 15,
    marginTop: 10,
  },
  startText: { color: "#fff", fontSize: 18, fontFamily: "Montserrat-SemiBold" },
  link: { fontSize: 16, color: "#333", fontFamily: "OpenSans-Regular" },
});
