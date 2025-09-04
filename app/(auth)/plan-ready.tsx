import React, { useState, useEffect, useMemo } from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, useColorScheme, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import Svg, { Circle } from "react-native-svg";

// ---- Theme typings that fix TS(2345) ----
type Theme = {
  bg: string;
  card: string;
  text: string;
  textSecondary: string;
  border: string;
  primary: string;
  ringBg: string;
  link: string;
};

const Palettes: Record<"light" | "dark", Theme> = {
  light: {
    bg: "#F6F7F9",
    card: "#FFFFFF",
    text: "#111111",
    textSecondary: "#4F4F4F",
    border: "#E6E6E6",
    primary: "#11A8FD",
    ringBg: "#E8EDF2",
    link: "#2C2C2C",
  },
  dark: {
    bg: "#0B0B0B",
    card: "#161616",
    text: "#FFFFFF",
    textSecondary: "#BDBDBD",
    border: "#2B2B2B",
    primary: "#11A8FD",
    ringBg: "#242A30",
    link: "#DEDEDE",
  },
};

const createStyles = (T: Theme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: "center",
      backgroundColor: T.bg,
      padding: 20,
    },
    title: {
      fontSize: 26,
      fontFamily: "Montserrat-SemiBold",
      marginTop: 70,
      textAlign: "center",
      color: T.text,
    },
    subtitle: {
      fontSize: 16,
      color: T.textSecondary,
      textAlign: "center",
      marginVertical: 10,
      fontFamily: "OpenSans-Regular",
    },
    card: {
      flexDirection: "row",
      backgroundColor: T.primary,
      borderRadius: 12,
      padding: 15,
      marginTop: 20,
      alignItems: "center",
      gap: 12,
      shadowColor: "#000",
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
    cardTitle: {
      fontSize: 18,
      fontFamily: "Montserrat-SemiBold",
      color: "#fff",
      marginBottom: 8,
    },
    cardDesc: {
      fontSize: 14,
      color: "#fff",
      marginBottom: 10,
      fontFamily: "OpenSans-Regular",
      opacity: 0.95,
    },
    cardImg: {
      width: 100,
      height: 100,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: "rgba(255,255,255,0.4)",
    },
    joinBtn: {
      backgroundColor: "#fff",
      paddingVertical: 6,
      paddingHorizontal: 14,
      borderRadius: 6,
      alignSelf: "flex-start",
    },
    joinText: { color: T.primary, fontFamily: "Montserrat-SemiBold" },

    progressWrapper: {
      marginVertical: 40,
      justifyContent: "center",
      alignItems: "center",
    },
    percent: {
      position: "absolute",
      fontSize: 22,
      fontFamily: "Montserrat-SemiBold",
      color: T.primary,
      textAlign: "center",
    },

    startBtn: {
      backgroundColor: T.primary,
      paddingVertical: 12,
      paddingHorizontal: 120,
      borderRadius: 8,
      marginBottom: 15,
      marginTop: 10,
    },
    startText: { color: "#fff", fontSize: 18, fontFamily: "Montserrat-SemiBold" },
    link: { fontSize: 16, color: T.link, fontFamily: "OpenSans-Regular" },
  });

export default function PlanReadyScreen() {
  const router = useRouter();
  const scheme = useColorScheme();
  const T = Palettes[scheme === "dark" ? "dark" : "light"];
  const styles = useMemo(() => createStyles(T), [T]);

  const [progress, setProgress] = useState(0);
  const targetProgress = 26;

  useEffect(() => {
    let current = 0;
    const id = setInterval(() => {
      current += 1;
      if (current > targetProgress) {
        clearInterval(id);
      } else {
        setProgress(current);
      }
    }, 30);
    return () => clearInterval(id);
  }, []);

  const size = 160;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (circumference * progress) / 100;

  return (
    <View style={styles.container}>
      <StatusBar barStyle={scheme === "dark" ? "light-content" : "dark-content"} />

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
          <TouchableOpacity
            style={styles.joinBtn}
            activeOpacity={0.9}
            onPress={() => router.push({ pathname: "/focus/[id]", params: { id: "full" } })}
          >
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
            stroke={T.ringBg}
            fill="none"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={strokeWidth}
          />
          <Circle
            stroke={T.primary}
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
        activeOpacity={0.9}
      >
        <Text style={styles.startText}>Start Now</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/(tabs)")} activeOpacity={0.8}>
        <Text style={styles.link}>Go to Homepage</Text>
      </TouchableOpacity>
    </View>
  );
}
