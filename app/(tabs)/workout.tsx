// app/(tabs)/WorkoutFiltersScreen.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  useColorScheme,
  StatusBar,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const Palettes = {
  light: {
    primary: "#11A8FD",
    text: "#111111",
    textSecondary: "#7A7A7A",
    border: "#E6E6E6",
    card: "#FFFFFF",
    bg: "#F6F7F9",
    chipLabel: "#9A9A9A",
    segmentBg: "#F0F3F6",
    segmentText: "#9AA3AD",
  },
  dark: {
    primary: "#11A8FD",
    text: "#FFFFFF",
    textSecondary: "#B8B8B8",
    border: "#2E2E2E",
    card: "#151515",
    bg: "#0B0B0B",
    chipLabel: "#BDBDBD",
    segmentBg: "#1E1E1E",
    segmentText: "#9AA3AD",
  },
};

const focusChips = [
  { id: "full", title: "Full Body", img: require("../../assets/images/full_body.png") },
  { id: "abs", title: "Abs", img: require("../../assets/images/abs.jpg") },
  { id: "arm", title: "Arm", img: require("../../assets/images/arm.jpg") },
  { id: "butt", title: "Butt & Leg", img: require("../../assets/images/butt_leg.jpg") },
  { id: "chest", title: "Chest", img: require("../../assets/images/chest.jpg") },
];

const focusPills = [
  { id: "fat", title: "Fat Burning", img: require("../../assets/images/fat_burning.jpg") },
  { id: "stretch", title: "Stretch & Warmup", img: require("../../assets/images/stretch_warmup.jpg") },
  { id: "body", title: "Body Focused", img: require("../../assets/images/body_focused.jpg") },
  { id: "balance", title: "Balance & Recovery", img: require("../../assets/images/balance_recovery.jpg") },
];

const bannerImgLight = require("../../assets/images/Banner.jpg");
// const bannerImgDark = require("../../assets/images/Banner-dark.jpg"); // optional dark variant

export default function WorkoutFiltersScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const T = Palettes[isDark ? "dark" : "light"];

  const [activeChip, setActiveChip] = useState("full");
  const [level, setLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [duration, setDuration] = useState<"4" | "5-10" | "10-15">("4");

  const bannerImg = bannerImgLight; // isDark ? bannerImgDark : bannerImgLight

  const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: T.bg },

    topbar: {
      paddingHorizontal: 16,
      paddingTop: 6,
      paddingBottom: 10,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
    },

    sectionHeader: {
      paddingHorizontal: 16,
      marginTop: 12,
      marginBottom: 10,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    sectionTitle: { fontSize: 20, fontWeight: "700", color: T.text },
    moreBtn: { flexDirection: "row", alignItems: "center", gap: 6 },
    moreText: { color: T.primary, fontWeight: "600" },

    // Chips
    chipWrap: { width: 90, alignItems: "center" },
    chipCircle: {
      width: 72,
      height: 72,
      borderRadius: 36,
      borderWidth: 2,
      borderColor: T.border,
      overflow: "hidden",
      backgroundColor: T.card,
    },
    chipImage: { width: "100%", height: "100%" },
    chipLabel: { marginTop: 6, fontSize: 13, color: T.chipLabel, fontWeight: "600" },

    // Pills grid
    pillGrid: {
      paddingHorizontal: 16,
      rowGap: 14,
      columnGap: 14,
      flexDirection: "row",
      flexWrap: "wrap",
    },
    pillCard: {
      flexDirection: "row",
      alignItems: "center",
      gap: 12,
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.border,
      borderRadius: 28,
      paddingHorizontal: 14,
      paddingVertical: 12,
      width: "48%",
    },
    pillAvatar: { width: 36, height: 36, borderRadius: 18 },
    pillText: { flex: 1, fontSize: 15, fontWeight: "700", color: T.text },

    // Card
    card: {
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.border,
      borderRadius: 12,
      padding: 16,
      marginTop: 16,
      marginHorizontal: 16,
    },
    cardTitle: { fontSize: 16, fontWeight: "700", marginBottom: 14, color: T.text },

    // Segments
    segmentRow: { flexDirection: "row", gap: 10 },
    segmentBtn: {
      flex: 1,
      backgroundColor: T.segmentBg,
      borderRadius: 22,
      paddingVertical: 12,
      alignItems: "center",
      borderWidth: 1,
      borderColor: T.border,
    },
    segmentText: { fontWeight: "700", color: T.segmentText },

    // Duration
    durationRow: { flexDirection: "row", gap: 12 },
    durationBox: {
      flex: 1,
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.border,
      borderRadius: 12,
      paddingVertical: 16,
      alignItems: "center",
    },
    durationBig: { fontSize: 20, fontWeight: "700", color: T.text },
    durationSmall: { marginTop: 4, fontSize: 12, color: T.textSecondary },

    // Banner
    bannerWrap: {
      marginTop: 18,
      marginHorizontal: 16,
      borderRadius: 16,
      overflow: "hidden",
      position: "relative",
      borderWidth: 1,
      borderColor: T.border,
      backgroundColor: T.card,
    },
    bannerImage: { width: "100%", height: 160, opacity: isDark ? 0.9 : 1 },
    bannerTextWrap: { position: "absolute", left: 16, top: 16, right: 130 },
    bannerTitle: { fontSize: 20, fontWeight: "800", color: "#FFFFFF" },
    bannerSubtitle: { marginTop: 6, fontSize: 12, color: "#EAEAEA" },
    bannerBtn: {
      position: "absolute",
      right: 12,
      top: 20,
      backgroundColor: T.card,
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: T.border,
    },
    bannerBtnText: { fontWeight: "700", color: T.text },

    // (Optional) Bottom tabs preview
    tabbar: {
      height: 74,
      backgroundColor: T.card,
      borderTopWidth: 1,
      borderTopColor: T.border,
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
    },
    tabItem: { alignItems: "center", gap: 4 },
    tabLabel: { fontSize: 12, color: isDark ? "#A0A0A0" : "#BDBDBD", fontWeight: "700" },
  });

  // --- Helpers INSIDE component so styles are in scope ---
  function SectionHeader({ title, onMore }: { title: string; onMore?: () => void }) {
    return (
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={onMore} style={styles.moreBtn}>
          <Text style={styles.moreText}>View More</Text>
          <Feather name="chevron-right" size={16} color={T.primary} />
        </TouchableOpacity>
      </View>
    );
  }

  function Card({ title, children }: { title: string; children: React.ReactNode }) {
    return (
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{title}</Text>
        {children}
      </View>
    );
  }
  // ------------------------------------------------------

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Top Bar */}
        <View style={styles.topbar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Feather name="arrow-left" size={24} color={T.text} />
          </TouchableOpacity>
          <View style={{ flexDirection: "row", gap: 16 }}>
            <Feather name="search" size={22} color={T.text} />
            <Feather name="clock" size={22} color={T.text} />
          </View>
        </View>

        {/* Body Focus Area – chips (tap -> navigate to /focus/[id]) */}
        <SectionHeader title="Body Focus Area" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 16 }}
        >
          {focusChips.map((c) => {
            const active = c.id === activeChip;
            return (
              <TouchableOpacity
                key={c.id}
                onPress={() => {
                  setActiveChip(c.id);
                  router.push({ pathname: "/focus/[id]", params: { id: c.id } });
                }}
                style={styles.chipWrap}
                activeOpacity={0.9}
              >
                <View
                  style={[
                    styles.chipCircle,
                    active && {
                      borderColor: T.primary,
                      shadowColor: "#000",
                      shadowOpacity: 0.08,
                      shadowRadius: 4,
                    },
                  ]}
                >
                  <Image source={c.img} style={styles.chipImage} />
                </View>
                <Text style={[styles.chipLabel, active && { color: T.primary }]} numberOfLines={1}>
                  {c.title}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Body Focus Area – pills grid (tap -> navigate to /focus/[id]) */}
        <SectionHeader title="Body Focus Area" />
        <View style={styles.pillGrid}>
          {focusPills.map((p) => (
            <TouchableOpacity
              key={p.id}
              activeOpacity={0.9}
              style={styles.pillCard}
              onPress={() => router.push({ pathname: "/focus/[id]", params: { id: p.id } })}
            >
              <Image source={p.img} style={styles.pillAvatar} />
              <Text style={styles.pillText} numberOfLines={1}>
                {p.title}
              </Text>
              <Feather name="chevron-right" size={18} color={T.textSecondary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Level */}
        <Card title="Level">
          <View style={styles.segmentRow}>
            {(["Beginner", "Intermediate", "Advanced"] as const).map((l) => {
              const active = level === l;
              return (
                <TouchableOpacity
                  key={l}
                  onPress={() => setLevel(l)}
                  style={[styles.segmentBtn, active && { backgroundColor: T.primary }]}
                >
                  <Text style={[styles.segmentText, active && { color: "#fff" }]}>{l}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Duration */}
        <Card title="Duration">
          <View style={styles.durationRow}>
            {(["4", "5-10", "10-15"] as const).map((d) => {
              const active = duration === d;
              return (
                <TouchableOpacity
                  key={d}
                  onPress={() => setDuration(d)}
                  style={[styles.durationBox, active && { borderColor: T.primary }]}
                >
                  <Text style={styles.durationBig}>{d}</Text>
                  <Text style={styles.durationSmall}>Mins</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </Card>

        {/* Banner */}
        <View style={styles.bannerWrap}>
          <Image source={bannerImg} style={styles.bannerImage} resizeMode="cover" />
          <View style={styles.bannerTextWrap}>
            <Text style={styles.bannerTitle}>Explore More Workouts</Text>
            <Text style={styles.bannerSubtitle}>Discover new ways to train, challenge</Text>
          </View>
          <TouchableOpacity
            style={styles.bannerBtn}
            onPress={() => router.push({ pathname: "/focus/[id]", params: { id: activeChip } })}
          >
            <Text style={styles.bannerBtnText}>View</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
