// app/splash.tsx (or app/index.tsx if this is your root)
import React, { useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  useColorScheme,
  StatusBar,
} from "react-native";
import { router } from "expo-router";

const Palettes = {
  light: {
    text: "#111111",
    overlay: "rgba(255,255,255,0.0)", // subtle or none
  },
  dark: {
    text: "#FFFFFF",
    overlay: "rgba(0,0,0,0.3)",
  },
};

export default function Splash() {
  const scheme = useColorScheme();
  const isDark = scheme === "dark";
  const T = Palettes[isDark ? "dark" : "light"];

  // Use your own dark/light assets
  const bgImg = isDark
    ? require("../assets/images/bg-dark1.png")   // <-- add this file
    : require("../assets/images/bg.jpg");

  const logo = isDark
    ? require("../assets/images/logo-dark1.png") // <-- your dark logo
    : require("../assets/images/logo.png");

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(auth)/number-verification");
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground source={bgImg} style={styles.container} resizeMode="cover">
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      {/* Optional overlay to ensure readability over any image */}
      <View style={[styles.overlay, { backgroundColor: T.overlay }]} />

      <Image source={logo} style={styles.logo} resizeMode="contain" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 12,
  },
  text: {
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
