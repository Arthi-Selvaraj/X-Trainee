import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  useColorScheme,
  TouchableOpacity,
  ImageBackground,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import * as Speech from "expo-speech"; // <-- make sure you've run: npx expo install expo-speech

const Palettes = {
  light: {
    bg: "#F6F7F9",
    text: "#111",
    textSecondary: "#6F6F6F",
    card: "#FFFFFF",
    border: "#E6E6E6",
    primary: "#11A8FD",
    divider: "#EFEFEF",
    overlay: "rgba(0,0,0,0.15)",
  },
  dark: {
    bg: "#0B0B0B",
    text: "#FFFFFF",
    textSecondary: "#BDBDBD",
    card: "#161616",
    border: "#2B2B2B",
    primary: "#11A8FD",
    divider: "#242424",
    overlay: "rgba(0,0,0,0.35)",
  },
};

const HERO_BY_SLUG: Record<string, any> = {
  "jumping-jacks": require("../../assets/images/stretch-jumping.png"),
  plank: require("../../assets/images/stretch_warmup.jpg"),
};

const INSTRUCTION_TEXT: Record<string, string> = {
  "jumping-jacks":
    "Start with feet together and arms at your sides. Jump up, spreading your legs shoulder-width apart while raising your arms overhead in a smooth arc. Return to the start and repeat.",
  plank:
    "Forearms on the floor, elbows under shoulders. Keep a straight line from head to heels. Engage your core and hold without dropping hips.",
};

export default function ExerciseDetail() {
  const { slug } = useLocalSearchParams<{ slug?: string }>();
  const id = slug?.toString() ?? "jumping-jacks";

  const router = useRouter();
  const isDark = useColorScheme() === "dark";
  const T = Palettes[isDark ? "dark" : "light"];

  // Timer
  const [seconds, setSeconds] = useState(20);
  const [running, setRunning] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null); // <-- FIXED TYPE

  // TTS state
  const [speaking, setSpeaking] = useState(false);
  const [paused, setPaused] = useState(false);

  const hero = HERO_BY_SLUG[id] ?? HERO_BY_SLUG["jumping-jacks"];
  const text = INSTRUCTION_TEXT[id] ?? INSTRUCTION_TEXT["jumping-jacks"];

  // --- TIMER EFFECT ---
  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setSeconds((s) => Math.max(0, s - 1));
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running]);

  // --- CLEANUP TTS ON UNMOUNT ---
  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  // --- TTS CONTROLS ---
  const speakInstructions = async () => {
    await Speech.stop();
    setPaused(false);

    Speech.speak(text, {
      language: "en-US",
      pitch: 1.0,
      rate: 0.98,
      onStart: () => setSpeaking(true),
      onDone: () => {
        setSpeaking(false);
        setPaused(false);
      },
      onStopped: () => {
        setSpeaking(false);
        setPaused(false);
      },
      onError: () => {
        setSpeaking(false);
        setPaused(false);
      },
    });
  };

  const pauseSpeech = async () => {
    try {
      await Speech.pause();
      setPaused(true);
    } catch {
      await Speech.stop();
      setPaused(false);
      setSpeaking(false);
    }
  };

  const resumeSpeech = async () => {
    try {
      await Speech.resume();
      setPaused(false);
      setSpeaking(true);
    } catch {
      speakInstructions(); // fallback
    }
  };

  const stopSpeech = async () => {
    await Speech.stop();
    setSpeaking(false);
    setPaused(false);
  };

  const onPausePress = () => {
    setRunning(false);
    speakInstructions();
  };

  const onPrevious = () => router.back();
  const onSkip = () => {
    // example: go to plank next
    // router.push({ pathname: "/exercise/[slug]", params: { slug: "plank" } });
  };

  const TimeLabel = useMemo(() => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }, [seconds]);

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: T.bg },
    hero: { height: 240 },
    heroImg: { width: "100%", height: "100%" },
    heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: T.overlay },
    topbar: {
      position: "absolute",
      top: 50,
      left: 16,
      right: 16,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    },

    sheet: {
      marginTop: -18,
      backgroundColor: T.card,
      borderTopLeftRadius: 18,
      borderTopRightRadius: 18,
      padding: 16,
      borderTopWidth: 1,
      borderColor: T.border,
      flex: 1,
    },

    headerRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    title: { fontSize: 20, fontWeight: "800", color: T.primary },
    actions: { flexDirection: "row", gap: 16 },

    howTo: {
      marginTop: 14,
      alignSelf: "center",
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      borderWidth: 1,
      borderColor: T.border,
      backgroundColor: T.card,
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 10,
    },
    howToText: { color: T.text, fontWeight: "700" },

    timerCard: {
      marginTop: 14,
      borderWidth: 1,
      borderColor: T.border,
      backgroundColor: T.card,
      borderRadius: 12,
      padding: 16,
      alignItems: "center",
    },
    timeLabel: { fontSize: 36, fontWeight: "900", color: T.text, marginVertical: 6 },

    controlsRow: {
      marginTop: 12,
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    prevBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      borderWidth: 1,
      borderColor: T.border,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 20,
    },
    skipBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      borderWidth: 1,
      borderColor: T.border,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 20,
    },
    pauseBtn: {
      paddingVertical: 12,
      paddingHorizontal: 26,
      borderRadius: 10,
      backgroundColor: T.primary,
    },
    pauseText: { color: "#fff", fontWeight: "800" },

    sectionTitle: { marginTop: 16, fontSize: 16, fontWeight: "800", color: T.text },
    paragraph: { marginTop: 8, color: T.textSecondary, lineHeight: 22 },
  });

  return (
    <View style={styles.container}>
      {/* HERO */}
      <View style={styles.hero}>
        <ImageBackground source={hero} style={styles.heroImg} resizeMode="cover">
          <View style={styles.heroOverlay} />
          <View style={styles.topbar}>
            <TouchableOpacity onPress={() => router.back()}>
              <Feather name="arrow-left" size={22} color="#fff" />
            </TouchableOpacity>
            <Feather name="clock" size={20} color="#fff" />
          </View>
        </ImageBackground>
      </View>

      {/* SHEET */}
      <View style={styles.sheet}>
        <View style={styles.headerRow}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
            <MaterialCommunityIcons name="bookmark-outline" size={22} color={T.primary} />
            <Text style={styles.title}>
              {(id.replace(/-/g, " ") + " - Beginner").replace(/\b\w/g, (c) => c.toUpperCase())}
            </Text>
          </View>
          <View style={styles.actions}>
            <Feather name="thumbs-up" size={20} color={T.primary} />
            <Feather name="thumbs-down" size={20} color={T.primary} />
            <MaterialCommunityIcons name="lightning-bolt" size={20} color={T.primary} />
          </View>
        </View>

        {/* How to do (toggles TTS) */}
        <TouchableOpacity
          onPress={() => (speaking ? stopSpeech() : speakInstructions())}
          style={styles.howTo}
          activeOpacity={0.9}
        >
          <Text style={styles.howToText}>How to do</Text>
          {speaking ? (
            <Feather name="volume-2" size={16} color={T.primary} />
          ) : (
            <Feather name="play" size={16} color={T.primary} />
          )}
        </TouchableOpacity>

        {/* Timer card */}
        <View style={styles.timerCard}>
          <Text style={styles.timeLabel}>{TimeLabel}</Text>

          <View style={styles.controlsRow}>
            <TouchableOpacity style={styles.prevBtn} onPress={onPrevious}>
              <Feather name="skip-back" size={16} color={T.text} />
              <Text style={{ color: T.text }}>Previous</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.pauseBtn}
              onPress={() => {
                if (running) {
                  setRunning(false);
                  speakInstructions(); // speak when pausing
                } else {
                  setRunning(true);
                  stopSpeech();
                }
              }}
            >
              <Text style={styles.pauseText}>{running ? "PAUSE" : "RESUME"}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.skipBtn} onPress={onSkip}>
              <Text style={{ color: T.text }}>Skip</Text>
              <Feather name="skip-forward" size={16} color={T.text} />
            </TouchableOpacity>
          </View>

          {speaking && (
            <View style={{ flexDirection: "row", gap: 12, marginTop: 12 }}>
              <TouchableOpacity onPress={paused ? resumeSpeech : pauseSpeech} style={[styles.prevBtn, { borderRadius: 12 }]}>
                <Feather name={paused ? "play" : "pause"} size={16} color={T.text} />
                <Text style={{ color: T.text }}>{paused ? "Resume Voice" : "Pause Voice"}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={stopSpeech} style={[styles.prevBtn, { borderRadius: 12 }]}>
                <Feather name="x" size={16} color={T.text} />
                <Text style={{ color: T.text }}>Stop Voice</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Instructions */}
        <Text style={styles.sectionTitle}>INSTRUCTIONS</Text>
        <Text style={styles.paragraph}>{text}</Text>
      </View>
    </View>
  );
}
