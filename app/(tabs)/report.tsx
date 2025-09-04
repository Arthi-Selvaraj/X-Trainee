// app/(tabs)/report.tsx
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  useColorScheme,
  StatusBar,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

type Day = { dow: string; date: number; selected?: boolean; done?: boolean };

// ---- THEME TYPES (fixes TS2345/2322) ----
type Theme = {
  primary: string;
  text: string;
  textSecondary: string;
  border: string;
  card: string;
  bg: string;
  chip: string;
};

const Palettes: Record<"light" | "dark", Theme> = {
  light: {
    primary: "#11A8FD",
    text: "#111111",
    textSecondary: "#7A7A7A",
    border: "#E6E6E6",
    card: "#FFFFFF",
    bg: "#F6F7F9",
    chip: "#F0F3F6",
  },
  dark: {
    primary: "#11A8FD",
    text: "#FFFFFF",
    textSecondary: "#BDBDBD",
    border: "#2B2B2B",
    card: "#151515",
    bg: "#0B0B0B",
    chip: "#1F1F1F",
  },
};

const week: Day[] = [
  { dow: "S", date: 14 },
  { dow: "M", date: 15 },
  { dow: "T", date: 16 },
  { dow: "W", date: 17, selected: true },
  { dow: "T", date: 18, done: true },
  { dow: "F", date: 19 },
  { dow: "S", date: 20 },
];

const sessions = [
  {
    id: "1",
    timeLabel: "Jun 17, 05:10 AM",
    title: "Lower Body - Day 1",
    duration: "00:40",
    kcal: "13.4 Kcal",
    img: require("../../assets/images/lower_body.jpg"),
  },
  {
    id: "2",
    timeLabel: "Jun 17, 05:10 AM",
    title: "Jumping jacks - Day 1",
    duration: "00:40",
    kcal: "13.4 Kcal",
    img: require("../../assets/images/jumping_jacks.jpg"),
  },
];

export default function ReportScreen() {
  const scheme = useColorScheme();
  const T = Palettes[scheme === "dark" ? "dark" : "light"];
  const styles = useMemo(() => createStyles(T), [T]);

  const [activeIdx, setActiveIdx] = useState(3);

  return (
    <View style={styles.container}>
      <StatusBar barStyle={scheme === "dark" ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={{ paddingBottom: 92 }} showsVerticalScrollIndicator={false}>
        {/* Topbar */}
        <View style={styles.topbar}>
          <Feather name="arrow-left" size={24} color={T.text} />
          <View style={{ flexDirection: "row", gap: 16 }}>
            <Feather name="search" size={22} color={T.text} />
            <Feather name="clock" size={22} color={T.text} />
          </View>
        </View>

        {/* LEVEL CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Level</Text>
          <View style={styles.levelRow}>
            <LevelStat
              icon={<MaterialCommunityIcons name="dumbbell" size={26} color={T.text} />}
              value="3"
              label="Workout"
              styles={styles}
              T={T}
            />
            <LevelStat
              icon={<MaterialCommunityIcons name="fire" size={26} color={T.text} />}
              value="24.6"
              label="Caloric"
              styles={styles}
              T={T}
            />
            <LevelStat
              icon={<MaterialCommunityIcons name="clock-outline" size={26} color={T.text} />}
              value="46"
              label="Minute"
              styles={styles}
              T={T}
            />
          </View>
        </View>

        {/* HISTORY – CALENDAR STRIP */}
        <View style={styles.card}>
          <SectionHeader title="History" T={T} styles={styles} />

          <View style={styles.weekRow}>
            {week.map((d, idx) => {
              const isSelected = idx === activeIdx || d.selected;
              const isDone = d.done;
              return (
                <View key={idx} style={{ alignItems: "center", width: 40 }}>
                  <Text style={styles.weekDow}>{d.dow}</Text>

                  <TouchableOpacity onPress={() => setActiveIdx(idx)} activeOpacity={0.8}>
                    <View
                      style={[
                        styles.dayCircle,
                        isSelected && !isDone && styles.selectedRing,
                        isDone && styles.doneFilled,
                      ]}
                    >
                      {isSelected && !isDone ? (
                        <MaterialCommunityIcons name="check" size={16} color={T.primary} />
                      ) : (
                        <Text style={[styles.dayNum, isDone && { color: "#fff" }]}>{d.date}</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>

          <View style={styles.divider} />

          <View style={styles.statsRow}>
            <View>
              <Text style={styles.statLabel}>Day mins</Text>
              <Text style={[styles.statValue, { color: T.primary }]}>35 min</Text>
            </View>
            <View>
              <Text style={styles.statLabel}>Workout Days</Text>
              <Text style={[styles.statValue, { color: T.primary }]}>1 Day</Text>
            </View>
          </View>
        </View>

        {/* HISTORY LIST */}
        <View style={styles.card}>
          <SectionHeader title="History" T={T} styles={styles} />
          {sessions.map((s, i) => (
            <View key={s.id} style={[styles.sessionItem, i !== sessions.length - 1 && { marginBottom: 12 }]}>
              <Image source={s.img} style={styles.sessionImg} />
              <View style={{ flex: 1 }}>
                <Text style={styles.sessionTime}>{s.timeLabel}</Text>
                <Text numberOfLines={1} style={styles.sessionTitle}>
                  {s.title}
                </Text>
                <View style={styles.sessionMetaRow}>
                  <View style={styles.metaChip}>
                    <Feather name="clock" size={14} color={T.text} />
                    <Text style={styles.metaText}>{s.duration}</Text>
                  </View>
                  <View style={styles.metaChip}>
                    <MaterialCommunityIcons name="fire" size={14} color={T.text} />
                    <Text style={styles.metaText}>{s.kcal}</Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function LevelStat({
  icon,
  value,
  label,
  styles,
  T,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  styles: ReturnType<typeof createStyles>;
  T: Theme;
}) {
  return (
    <View style={styles.levelItem}>
      <View style={{ opacity: 0.7 }}>{icon}</View>
      <Text style={[styles.levelValue, { color: T.primary }]}>{value}</Text>
      <Text style={styles.levelLabel}>{label}</Text>
    </View>
  );
}

function SectionHeader({
  title,
  T,
  styles,
}: {
  title: string;
  T: Theme;
  styles: ReturnType<typeof createStyles>;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.cardTitle}>{title}</Text>
      <TouchableOpacity style={styles.viewMore} activeOpacity={0.8}>
        <Text style={[styles.viewMoreText, { color: T.primary }]}>View More</Text>
        <Feather name="chevron-right" size={16} color={T.primary} />
      </TouchableOpacity>
    </View>
  );
}

const createStyles = (T: Theme) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: T.bg },

    topbar: {
      paddingHorizontal: 16,
      paddingTop: 6,
      paddingBottom: 10,
      alignItems: "center",
      flexDirection: "row",
      justifyContent: "space-between",
    },

    card: {
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.border,
      borderRadius: 16,
      padding: 16,
      marginHorizontal: 16,
      marginTop: 14,
    },
    cardTitle: { fontSize: 20, fontWeight: "800", color: T.text },

    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 10,
    },
    viewMore: { flexDirection: "row", alignItems: "center", gap: 6 },
    viewMoreText: { fontWeight: "700" },

    levelRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 8 },
    levelItem: { width: "33%", alignItems: "center", gap: 6 },
    levelValue: { fontSize: 22, fontWeight: "800" },
    levelLabel: { fontSize: 12, color: T.textSecondary },

    weekRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 2,
      marginTop: 8,
      marginBottom: 8,
    },
    weekDow: { fontSize: 12, color: T.textSecondary, marginBottom: 6 },

    dayCircle: {
      width: 42,
      height: 42,
      borderRadius: 21,
      borderWidth: 1,
      borderColor: T.border,
      backgroundColor: T.card,
      justifyContent: "center",
      alignItems: "center",
    },
    selectedRing: {
      borderColor: T.primary,
    },
    doneFilled: {
      backgroundColor: T.primary,
      borderColor: T.primary,
    },
    dayNum: { fontSize: 14, fontWeight: "700", color: T.text },

    divider: { height: 1, backgroundColor: T.border, marginVertical: 14 },

    statsRow: {
      flexDirection: "row",
      justifyContent: "space-between",
    },
    statLabel: { color: T.textSecondary, fontSize: 13 },
    statValue: { marginTop: 6, fontSize: 16, fontWeight: "800" },

    sessionItem: {
      flexDirection: "row",
      gap: 12,
      borderWidth: 1,
      borderColor: T.border,
      backgroundColor: T.card,
      borderRadius: 12,
      padding: 10,
    },
    sessionImg: { width: 84, height: 84, borderRadius: 10 },
    sessionTime: { color: T.textSecondary, fontSize: 12, marginBottom: 4 },
    sessionTitle: { fontSize: 18, fontWeight: "800", color: T.text, marginBottom: 8 },
    sessionMetaRow: { flexDirection: "row", gap: 12 },
    metaChip: { flexDirection: "row", alignItems: "center", gap: 6 },
    metaText: { fontSize: 12, color: T.textSecondary, fontWeight: "600" },

    tabbar: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 74,
      backgroundColor: T.card,
      borderTopWidth: 1,
      borderTopColor: T.border,
      flexDirection: "row",
      justifyContent: "space-around",
      alignItems: "center",
    },
    tabItem: { alignItems: "center", gap: 4 },
    tabLabel: { fontSize: 12, color: "#BDBDBD", fontWeight: "700" },
  });
