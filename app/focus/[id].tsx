import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  useColorScheme,
  StatusBar,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

// ---- THEME ----
const Palettes = {
  light: {
    bg: "#F6F7F9",
    text: "#111111",
    textSecondary: "#6F6F6F",
    card: "#FFFFFF",
    border: "#E6E6E6",
    primary: "#11A8FD",
    chip: "#F0F3F6",
    tileBorder: "#EDEDED",
    divider: "#EFEFEF",
    overlay: "rgba(0,0,0,0.25)",
  },
  dark: {
    bg: "#0B0B0B",
    text: "#FFFFFF",
    textSecondary: "#BDBDBD",
    card: "#161616",
    border: "#2B2B2B",
    primary: "#11A8FD",
    chip: "#1F1F1F",
    tileBorder: "#2A2A2A",
    divider: "#242424",
    overlay: "rgba(0,0,0,0.4)",
  },
};

// ---- TYPES ----
type FocusId = "full" | "abs" | "arm" | "butt" | "chest";
type Exercise = { slug: string; title: string; meta: string; img: any };

// ---- ASSETS ----
const HERO: Record<FocusId, any> = {
  full: require("../../assets/images/workout-full-body.png"),
  abs: require("../../assets/images/jf-legs.png"),
  arm: require("../../assets/images/jf-arms.png"),
  butt: require("../../assets/images/stretch-knees.jpg"),
  chest: require("../../assets/images/workout-chest.png"),
};

const EXERCISES_BY_FOCUS: Record<FocusId, Exercise[]> = {
  full: [
    { slug: "jumping-jacks", title: "Jumping Jacks", meta: "00:20 mins", img: require("../../assets/images/stretch-jumping.png") },
    { slug: "abdominal-crunches", title: "Abdominal Crunches", meta: "x16", img: require("../../assets/images/abs.jpg") },
    { slug: "russian-twist", title: "Russian Twist", meta: "x20", img: require("../../assets/images/body_focused.jpg") },
    { slug: "mountain-climber", title: "Mountain Climber", meta: "x16", img: require("../../assets/images/balance_recovery.jpg") },
    { slug: "heel-touch", title: "Heel Touch", meta: "x20", img: require("../../assets/images/fat_burning.jpg") },
    { slug: "leg-raises", title: "Leg Raises", meta: "x16", img: require("../../assets/images/butt_leg.jpg") },
    { slug: "plank", title: "Plank", meta: "00:20", img: require("../../assets/images/stretch_warmup.jpg") },
    { slug: "cobra-stretch", title: "Cobra Stretch", meta: "00:30", img: require("../../assets/images/stretch-knees.jpg") },
    { slug: "spine-lumbar-left", title: "Spine Lumbar Twist Left", meta: "00:30", img: require("../../assets/images/jf-legs.png") },
    { slug: "spine-lumbar-right", title: "Spine Lumbar Twist Right", meta: "00:20", img: require("../../assets/images/jf-arms.png") },
  ],
  abs: [
    { slug: "crunches", title: "Crunches", meta: "x20", img: require("../../assets/images/abs.jpg") },
    { slug: "plank", title: "Plank", meta: "00:30", img: require("../../assets/images/stretch_warmup.jpg") },
  ],
  arm: [
    { slug: "diamond-pushups", title: "Diamond Push-ups", meta: "x12", img: require("../../assets/images/arm.jpg") },
    { slug: "tricep-dips", title: "Tricep Dips", meta: "x15", img: require("../../assets/images/workout-chest.png") },
  ],
  butt: [
    { slug: "glute-bridge", title: "Glute Bridge", meta: "x20", img: require("../../assets/images/butt_leg.jpg") },
  ],
  chest: [
    { slug: "pushups", title: "Push-ups", meta: "x20", img: require("../../assets/images/chest.jpg") },
  ],
};

export default function FocusDetailPage() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const scheme = useColorScheme();
  const T = Palettes[scheme === "dark" ? "dark" : "light"];

  const rawId = (id ?? "full").toString();
  const allowed: FocusId[] = ["full", "abs", "arm", "butt", "chest"];
  const focusId: FocusId = (allowed.includes(rawId as FocusId) ? rawId : "full") as FocusId;

  const hero = HERO[focusId];
  const exercises = useMemo(() => EXERCISES_BY_FOCUS[focusId], [focusId]);

  const durationLabel = "20 mins";
  const countLabel = `${exercises.length} Exercise`;

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: T.bg },

    heroWrap: { height: 200, overflow: "hidden" },
    heroImg: { width: "100%", height: "100%" },
    heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: T.overlay },
    heroTopBar: {
      position: "absolute",
      top: 52,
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
      paddingTop: 14,
      paddingBottom: 20,
      borderTopWidth: 1,
      borderColor: T.border,
    },

    titleRow: {
      paddingHorizontal: 16,
      paddingBottom: 10,
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
    },
    title: { fontSize: 18, fontWeight: "800", color: T.text },
    bolt: { marginLeft: "auto" },

    tilesRow: { paddingHorizontal: 16, flexDirection: "row", gap: 14, marginBottom: 8 },
    tile: {
      flex: 1,
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.tileBorder,
      borderRadius: 12,
      paddingVertical: 14,
      alignItems: "center",
      justifyContent: "center",
      shadowColor: "#000",
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    tileNum: { fontSize: 20, fontWeight: "900", color: T.text, marginTop: 6 },
    tileCaption: { fontSize: 12, color: T.textSecondary, marginTop: 2 },

    sectionHeader: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6 },
    sectionTitle: { fontSize: 18, fontWeight: "800", color: T.text },

    listWrap: {
      backgroundColor: T.card,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: T.border,
      marginTop: 8,
    },
    row: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: T.divider,
      gap: 12,
    },
    thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: T.chip },
    rowContent: { flex: 1 },
    rowTitle: { fontSize: 16, fontWeight: "700", color: T.text },
    rowMeta: { fontSize: 12, color: T.textSecondary, marginTop: 2 },
    more: { padding: 4 },

    footer: {
      padding: 16,
      backgroundColor: T.card,
      borderTopWidth: 1,
      borderTopColor: T.border,
    },
    startBtn: { backgroundColor: T.primary, borderRadius: 10, alignItems: "center", paddingVertical: 14 },
    startText: { color: "#FFFFFF", fontSize: 16, fontWeight: "800" },
  });

  const prettyTitle =
    (focusId === "full" ? "Full Body" : focusId.charAt(0).toUpperCase() + focusId.slice(1)) +
    " Workouts - Beginner";

  return (
    <View style={styles.container}>
      <StatusBar barStyle={scheme === "dark" ? "light-content" : "dark-content"} />

      {/* Hero */}
      <View style={styles.heroWrap}>
        <ImageBackground source={hero} style={styles.heroImg} resizeMode="cover">
          <View style={styles.heroOverlay} />
          <View style={styles.heroTopBar}>
            <TouchableOpacity onPress={() => router.back()}>
              <Feather name="arrow-left" size={22} color="#fff" />
            </TouchableOpacity>
            <Feather name="clock" size={20} color="#fff" />
          </View>
        </ImageBackground>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        <View style={styles.sheet}>
          {/* Title */}
          <View style={styles.titleRow}>
            <Text style={styles.title}>{prettyTitle}</Text>
            <MaterialCommunityIcons name="lightning-bolt" size={20} color={T.primary} style={styles.bolt} />
          </View>

          {/* Tiles */}
          <View style={styles.tilesRow}>
            <View style={styles.tile}>
              <Feather name="clock" size={20} color={"#888"} />
              <Text style={styles.tileNum}>{durationLabel}</Text>
              <Text style={styles.tileCaption}>Duration</Text>
            </View>
            <View style={styles.tile}>
              <MaterialCommunityIcons name="arm-flex" size={20} color={"#888"} />
              <Text style={styles.tileNum}>{countLabel}</Text>
              <Text style={styles.tileCaption}>Exercise</Text>
            </View>
          </View>

          {/* Exercises */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Exercises</Text>
          </View>

          <View style={styles.listWrap}>
            {exercises.map((ex) => (
              <TouchableOpacity
                key={ex.slug}
                style={styles.row}
                activeOpacity={0.85}
                onPress={() => router.push({ pathname: "/exercise/[slug]", params: { slug: ex.slug } })}
              >
                <Image source={ex.img} style={styles.thumb} />
                <View style={styles.rowContent}>
                  <Text style={styles.rowTitle}>{ex.title}</Text>
                  <Text style={styles.rowMeta}>{ex.meta}</Text>
                </View>

                <TouchableOpacity
                  style={styles.more}
                  onPress={() => router.push({ pathname: "/exercise/[slug]", params: { slug: ex.slug } })}
                >
                  <Feather name="more-vertical" size={18} color={T.text} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>

          {/* Footer Start Button */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.startBtn}
              onPress={() =>
                router.push({
                  pathname: "/exercise/[slug]",
                  params: { slug: exercises[0]?.slug ?? "jumping-jacks" },
                })
              }
            >
              <Text style={styles.startText}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
