// app/(tabs)/profile.tsx (or wherever you keep it)
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Switch,
  useColorScheme,
  StatusBar,
} from "react-native";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";

/** ----- Theme (typed) ----- */
type Theme = {
  primary: string;
  text: string;
  textSecondary: string;
  border: string;
  card: string;
  bg: string;
};

const Palettes: Record<"light" | "dark", Theme> = {
  light: {
    primary: "#11A8FD",
    text: "#111111",
    textSecondary: "#7A7A7A",
    border: "#E6E6E6",
    card: "#FFFFFF",
    bg: "#F6F7F9",
  },
  dark: {
    primary: "#11A8FD",
    text: "#FFFFFF",
    textSecondary: "#BDBDBD",
    border: "#2B2B2B",
    card: "#1A1A1A",
    bg: "#0B0B0B",
  },
};

export default function ProfilePage() {
  const system = useColorScheme();
  // start with system preference; the switch will override it
  const [dark, setDark] = useState(system === "dark");
  const T = dark ? Palettes.dark : Palettes.light;
  const styles = useMemo(() => createStyles(T), [T]);

  return (
    <View style={{ flex: 1, backgroundColor: T.bg }}>
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={{ paddingBottom: 24 }} showsVerticalScrollIndicator={false}>
        {/* Top bar */}
        <View style={styles.topbar}>
          <TouchableOpacity>
            <Feather name="arrow-left" size={24} color={T.text} />
          </TouchableOpacity>
          <Feather name="clock" size={22} color={T.text} />
        </View>

        {/* PROFILE CARD */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Profile</Text>

          {/* Avatar with blue ring */}
          <View style={styles.avatarRing}>
            <Image source={require("../../assets/images/avatar.jpg")} style={styles.avatarImg} />
          </View>

          <Text style={styles.name}>Shane</Text>
          <Text style={styles.phone}>+1 310-555-7788</Text>

          {/* Stats row */}
          <View style={styles.statsRow}>
            <StatTile
              icon={<Feather name="clock" size={22} color={T.text} />}
              value="0h 46m"
              label="Total Time"
              styles={styles}
              T={T}
            />
            <StatTile
              icon={<MaterialCommunityIcons name="fire" size={22} color={T.text} />}
              value="24.6"
              label="Burned"
              styles={styles}
              T={T}
            />
            <StatTile
              icon={<MaterialCommunityIcons name="arm-flex" size={22} color={T.text} />}
              value="3"
              label="Done"
              styles={styles}
              T={T}
            />
          </View>
        </View>

        {/* SETTINGS LIST */}
        <SettingsItem
          icon={<Feather name="user" size={18} color={T.text} />}
          label="Personal"
          styles={styles}
          T={T}
          onPress={() => {}}
        />
        <SettingsItem
          icon={<Feather name="settings" size={18} color={T.text} />}
          label="General"
          styles={styles}
          T={T}
          onPress={() => {}}
        />

        <SettingsItem
          icon={<MaterialCommunityIcons name="theme-light-dark" size={18} color={T.text} />}
          label="Change Theme"
          styles={styles}
          T={T}
          trailing={
            <Switch
              value={dark}
              onValueChange={setDark}
              trackColor={{ false: "#D7D7D7", true: "#3A3A3A" }}
              thumbColor={dark ? T.primary : "#FFFFFF"}
            />
          }
        />

        <SettingsItem
          icon={<Feather name="bell" size={18} color={T.text} />}
          label="Notification"
          styles={styles}
          T={T}
          onPress={() => {}}
        />
        <SettingsItem
          icon={<Feather name="help-circle" size={18} color={T.text} />}
          label="Help"
          styles={styles}
          T={T}
          onPress={() => {}}
        />
        <SettingsItem
          icon={<Feather name="share-2" size={18} color={T.text} />}
          label="Share with friends"
          styles={styles}
          T={T}
          onPress={() => {}}
        />
        <SettingsItem
          icon={<Feather name="star" size={18} color={T.text} />}
          label="Rate us"
          styles={styles}
          T={T}
          onPress={() => {}}
        />
        <SettingsItem
          icon={<Feather name="file-text" size={18} color={T.text} />}
          label="Feedback"
          styles={styles}
          T={T}
          onPress={() => {}}
        />
      </ScrollView>
    </View>
  );
}

function StatTile({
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
    <View style={styles.statTile}>
      <View style={{ opacity: 0.8 }}>{icon}</View>
      <Text style={[styles.statValue, { color: T.primary }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SettingsItem({
  icon,
  label,
  trailing,
  onPress,
  styles,
  T,
}: {
  icon: React.ReactNode;
  label: string;
  trailing?: React.ReactNode;
  onPress?: () => void;
  styles: ReturnType<typeof createStyles>;
  T: Theme;
}) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.settingItem}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>{icon}</View>
        <Text style={styles.settingText}>{label}</Text>
      </View>
      {trailing ? <View>{trailing}</View> : <Feather name="chevron-right" size={20} color={T.textSecondary} />}
    </TouchableOpacity>
  );
}

const createStyles = (T: Theme) =>
  StyleSheet.create({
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
      marginTop: 10,
      alignItems: "center",
    },
    cardTitle: { fontSize: 20, fontWeight: "800", color: T.text, marginBottom: 14 },

    avatarRing: {
      width: 130,
      height: 130,
      borderRadius: 65,
      borderWidth: 3,
      borderColor: T.primary,
      overflow: "hidden",
      marginBottom: 14,
    },
    avatarImg: { width: "100%", height: "100%" },

    name: { fontSize: 24, fontWeight: "800", color: T.text },
    phone: { marginTop: 6, fontSize: 14, color: T.textSecondary },

    statsRow: {
      width: "100%",
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 16,
    },
    statTile: {
      width: "32%",
      alignItems: "center",
      gap: 6,
      borderWidth: 1,
      borderColor: T.border,
      borderRadius: 12,
      paddingVertical: 14,
      backgroundColor: T.card,
    },
    statValue: { fontSize: 18, fontWeight: "800" },
    statLabel: { fontSize: 12, color: T.text, fontWeight: "700" },

    settingItem: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginHorizontal: 16,
      marginTop: 12,
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 16,
    },
    settingLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
    settingIcon: {
      width: 28,
      height: 28,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: T.border,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: T.bg,
    },
    settingText: { fontSize: 16, color: T.text },
  });
