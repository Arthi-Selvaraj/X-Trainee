import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  useColorScheme,
} from "react-native";

const Colors = {
  light: {
    background: "#FFFFFF",
    cardBackground: "#FFFFFF",
    text: "#000000",
    textSecondary: "#666666",
    primary: "#00BFFF",
    inputBackground: "#F5F5F5",
    inputBorder: "#E0E0E0",
    shadow: "rgba(0,0,0,0.1)",
  },
  dark: {
    background: "#000000",
    cardBackground: "#1A1A1A",
    text: "#FFFFFF",
    textSecondary: "#AAAAAA",
    primary: "#00BFFF",
    inputBackground: "#2A2A2A",
    inputBorder: "#333333",
    shadow: "rgba(255,255,255,0.1)",
  },
};

export default function FitnessHome() {
  // Follow device theme (like your OTP example)
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === "dark";

  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState("Beginner");

  const theme = Colors[isDarkMode ? "dark" : "light"];

  const appIcon = isDarkMode
    ? require("../../assets/images/app-icon-dark.png") // <-- add this asset
    : require("../../assets/images/app-icon.png");

  // If your PNGs are single-color, you can tint them to match theme
  const searchIconSource = require("../../assets/images/search.png");
  const micIconSource = require("../../assets/images/mic.png");

  const weekDays = useMemo(
    () => [
      { day: 14, active: false },
      { day: 15, active: false },
      { day: 16, active: false },
      { day: 17, active: true },
      { day: 18, active: false },
      { day: 19, active: false },
      { day: 20, active: false },
    ],
    []
  );

  const workoutCategories = ["Beginner", "Intermediate", "Advanced"];

  const workouts = [
    {
      title: "Full Body",
      duration: "25 mins",
      exercises: "25 Exercise",
      img: require("../../assets/images/workout-full-body.png"),
    },
    {
      title: "Chest",
      duration: "30 mins",
      exercises: "20 Exercise",
      img: require("../../assets/images/workout-chest.png"),
    },
  ];

  const justForYouWorkouts = [
    {
      title: "Arm Building Circuit",
      duration: "8 mins",
      level: "Intermediate",
      img: require("../../assets/images/jf-arms.png"),
    },
    {
      title: "7 Min Leg Workout",
      duration: "7 mins",
      level: "Beginner",
      img: require("../../assets/images/jf-legs.png"),
    },
  ];

  const stretchWorkouts = [
    {
      title: "Jumping Jacks",
      reps: "×30 reps",
      img: require("../../assets/images/stretch-jumping.png"),
    },
    {
      title: "High Knees",
      reps: "×30 reps",
      img: require("../../assets/images/stretch-knees.jpg"),
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 50,
      paddingBottom: 20,
    },
    logo: { flexDirection: "row", alignItems: "center" },
    logoIcon: { marginRight: 6, },

    proButton: {
      backgroundColor: theme.primary,
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },
    proIconImage: { width: 20, height: 20, marginRight: 6 },
    proText: { color: "#FFFFFF", fontWeight: "600", fontFamily: "OpenSans-SemiBold" },

    searchContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.inputBackground,
      borderWidth: 1,
      borderColor: theme.inputBorder,
      borderRadius: 15,
      height: 45,
      paddingHorizontal: 12,
      marginHorizontal: 20,
      marginBottom: 16,
    },
    searchIcon: {
      width: 20,
      height: 20,
      marginRight: 8,
      tintColor: isDarkMode ? "#AAAAAA" : "#666666",
    },
    micIcon: {
      width: 20,
      height: 20,
      marginLeft: 8,
      tintColor: isDarkMode ? "#DDDDDD" : "#333333",
    },
    searchInput: {
      flex: 1,
      backgroundColor: "transparent",
      paddingVertical: 10,
      paddingHorizontal: 8,
      fontSize: 16,
      color: theme.text,
      fontFamily: "OpenSans-Regular",
    },

    scrollContent: { paddingBottom: 100 },

    card: {
      backgroundColor: theme.cardBackground,
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 20,
      marginBottom: 24,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
      borderWidth: 1,
      borderColor: theme.inputBorder,
    },

    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.text,
      fontFamily: "Montserrat-SemiBold",
    },
    viewMore: { color: theme.primary, fontSize: 14, fontFamily: "OpenSans-Regular" },

    goalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 16,
    },
    goalTitle: {
      fontSize: 18,
      fontWeight: "600",
      color: theme.text,
      fontFamily: "Montserrat-SemiBold",
    },
    goalPercentage: {
      fontSize: 16,
      color: theme.textSecondary,
      fontFamily: "OpenSans-Regular",
    },
    weekDays: {
      flexDirection: "row",
      justifyContent: "space-around",
      marginBottom: 16,
    },
    dayCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      borderWidth: 1,
      borderColor: isDarkMode ? "#444" : "#D3D3D3",
      backgroundColor: isDarkMode ? "#141414" : "#FFFFFF",
    },
    activeDayCircle: {
      backgroundColor: theme.primary,
      borderColor: theme.primary,
    },
    dayText: {
      color: theme.text,
      fontWeight: "600",
      fontFamily: "OpenSans-SemiBold",
    },
    activeDayText: {
      color: "#FFFFFF",
    },
    stayActiveButton: {
      backgroundColor: theme.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 25,
      alignSelf: "center",
    },
    stayActiveText: {
      color: "#FFFFFF",
      fontWeight: "600",
      fontFamily: "OpenSans-SemiBold",
    },

    fullBodyCard: {
      backgroundColor: theme.primary,
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 20,
      marginBottom: 24,
      flexDirection: "row",
      alignItems: "center",
      shadowColor: "rgba(0,0,0,0.2)",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    fullBodyContent: { flex: 1, marginRight: 16 },
    fullBodyTitle: {
      color: "#FFFFFF",
      fontSize: 20,
      fontWeight: "700",
      marginBottom: 4,
      fontFamily: "Montserrat-Bold",
    },
    fullBodySubtitle: { color: "#FFFFFF", fontSize: 16, marginBottom: 8, fontFamily: "OpenSans-Regular" },
    fullBodyDescription: {
      color: "#FFFFFF",
      fontSize: 12,
      marginBottom: 16,
      opacity: 0.9,
      fontFamily: "OpenSans-Regular",
    },
    startNowButton: {
      backgroundColor: "#FFFFFF",
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 5,
      alignSelf: "flex-start",
    },
    startNowText: { color: theme.primary, fontWeight: "600", fontFamily: "OpenSans-SemiBold" },
    fullBodyImage: { width: 100, height: 80, borderRadius: 8 },

    todaySessionRow: { flexDirection: "row", marginBottom: 12 },
    sessionLabel: {
      color: theme.primary,
      fontSize: 16,
      fontWeight: "600",
      width: "40%",
      fontFamily: "OpenSans-SemiBold",
    },
    sessionValue: { color: theme.text, fontSize: 16, flex: 1, fontFamily: "OpenSans-Regular" },

    categoryTabs: { flexDirection: "row", paddingHorizontal: 20, marginBottom: 16 },
    categoryTab: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 25,
      marginRight: 12,
      backgroundColor: theme.inputBackground,
    },
    activeCategoryTab: { backgroundColor: theme.primary },
    categoryTabText: { color: theme.textSecondary, fontWeight: "500", fontFamily: "OpenSans-Medium" },
    activeCategoryTabText: { color: "#FFFFFF" },

    workoutGrid: { flexDirection: "row", paddingHorizontal: 20, gap: 12 },
    workoutCard: {
      flex: 1,
      backgroundColor: theme.cardBackground,
      borderRadius: 16,
      padding: 16,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.inputBorder,
    },
    workoutImg: { width: "100%", height: 90, borderRadius: 12, marginBottom: 12 },
    workoutTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.text,
      marginBottom: 8,
      textAlign: "center",
      fontFamily: "Montserrat-SemiBold",
    },
    workoutMeta: {
      fontSize: 12,
      color: theme.textSecondary,
      textAlign: "center",
      marginBottom: 8,
      fontFamily: "OpenSans-Regular",
    },
    lightning: { width: 14, height: 14, tintColor: theme.primary },

    justForYouList: { paddingHorizontal: 20 },
    justForYouItem: {
      flexDirection: "row",
      backgroundColor: theme.cardBackground,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.inputBorder,
    },
    jfThumb: { width: 60, height: 60, borderRadius: 12, marginRight: 16 },
    justForYouContent: { flex: 1 },
    justForYouTitle: {
      fontSize: 16,
      fontWeight: "600",
      color: theme.text,
      marginBottom: 4,
      fontFamily: "Montserrat-SemiBold",
    },
    justForYouMeta: { fontSize: 12, color: theme.textSecondary, marginBottom: 6, fontFamily: "OpenSans-Regular" },
    lightningRow: { flexDirection: "row", gap: 4 },

    stretchGrid: { flexDirection: "row", paddingHorizontal: 20, gap: 12 },
    stretchCard: {
      flex: 1,
      borderRadius: 16,
      overflow: "hidden",
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      borderWidth: 1,
      borderColor: theme.inputBorder,
      backgroundColor: theme.cardBackground,
    },
    stretchImage: { height: 120, width: "100%" },
    stretchOverlay: { position: "absolute", left: 12, bottom: 10 },
    stretchTitle: {
      color: "#FFFFFF",
      fontSize: 14,
      fontWeight: "600",
      textShadowColor: "rgba(0,0,0,0.7)",
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
      fontFamily: "Montserrat-SemiBold",
    },
    stretchReps: {
      color: "#FFFFFF",
      fontSize: 12,
      textShadowColor: "rgba(0,0,0,0.7)",
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
      fontFamily: "OpenSans-Regular",
    },

    exploreMore: {
      backgroundColor: theme.text,
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 20,
      marginTop: 14,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    exploreContent: { flex: 1 },
    exploreTitle: {
      color: theme.background,
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 4,
      fontFamily: "Montserrat-Bold",
    },
    exploreSubtitle: {
      color: theme.background,
      fontSize: 12,
      opacity: 0.8,
      fontFamily: "OpenSans-Regular",
    },
    exploreButton: { backgroundColor: theme.background, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 },
    exploreButtonText: { color: theme.text, fontWeight: "600", fontFamily: "OpenSans-SemiBold" },
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logo}>
          <Image source={appIcon} style={styles.logoIcon} resizeMode="contain" />
        </View>

        <TouchableOpacity style={styles.proButton}>
          <Image source={require("../../assets/images/crown.png")} style={styles.proIconImage} resizeMode="contain" />
          <Text style={styles.proText}>Pro</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Image source={searchIconSource} style={styles.searchIcon} resizeMode="contain" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Workouts, Plans"
          placeholderTextColor={isDarkMode ? "#9A9A9A" : "#888"}
          value={searchText}
          onChangeText={setSearchText}
        />
        <TouchableOpacity onPress={() => {}}>
          <Image source={micIconSource} style={styles.micIcon} resizeMode="contain" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Weekly Goal */}
        <View style={styles.card}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalTitle}>Weekly Goal</Text>
            <Text style={styles.goalPercentage}>0%</Text>
          </View>

          <View style={styles.weekDays}>
            {weekDays.map((day) => (
              <TouchableOpacity
                key={day.day}
                style={[styles.dayCircle, day.active && styles.activeDayCircle]}
              >
                <Text style={[styles.dayText, day.active && styles.activeDayText]}>{day.day}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity style={styles.stayActiveButton}>
            <Text style={styles.stayActiveText}>Stay Active Today</Text>
          </TouchableOpacity>
        </View>

        {/* Full Body Feature */}
        <TouchableOpacity style={styles.fullBodyCard}>
          <View style={styles.fullBodyContent}>
            <Text style={styles.fullBodyTitle}>FULL BODY</Text>
            <Text style={styles.fullBodySubtitle}>24/7 Fitness Challenge</Text>
            <Text style={styles.fullBodyDescription}>
              Start your body building journey to target all muscle groups and build your dream
              body in 4 weeks.
            </Text>
            <TouchableOpacity style={styles.startNowButton}>
              <Text style={styles.startNowText}>Start Now</Text>
            </TouchableOpacity>
          </View>
          <Image source={require("../../assets/images/workout-full-body.png")} style={styles.fullBodyImage} />
        </TouchableOpacity>

        {/* Today's Session */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Today's Session</Text>
          <View style={styles.todaySessionRow}>
            <Text style={styles.sessionLabel}>Workout of the Day:</Text>
            <Text style={styles.sessionValue}>Chest & Triceps</Text>
          </View>
          <View style={styles.todaySessionRow}>
            <Text style={styles.sessionLabel}>Trainer Tip:</Text>
            <Text style={styles.sessionValue}>"Focus on form over weight."</Text>
          </View>
          <View style={styles.todaySessionRow}>
            <Text style={styles.sessionLabel}>Time Duration:</Text>
            <Text style={styles.sessionValue}>45 minutes</Text>
          </View>
          <TouchableOpacity style={styles.startNowButton}>
            <Text style={styles.startNowText}>Start Now</Text>
          </TouchableOpacity>
        </View>

        {/* Body Focus Area */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Body Focus Area</Text>
          <TouchableOpacity>
            <Text style={styles.viewMore}>View More →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.categoryTabs}>
          {workoutCategories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[styles.categoryTab, activeTab === category && styles.activeCategoryTab]}
              onPress={() => setActiveTab(category)}
            >
              <Text
                style={[styles.categoryTabText, activeTab === category && styles.activeCategoryTabText]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.workoutGrid}>
          {workouts.map((w, idx) => (
            <TouchableOpacity key={idx} style={styles.workoutCard}>
              <Image source={w.img} style={styles.workoutImg} resizeMode="cover" />
              <Text style={styles.workoutTitle}>{w.title}</Text>
              <Text style={styles.workoutMeta}>
                {w.duration} • {w.exercises}
              </Text>
              <Image source={require("../../assets/images/lightening.png")} style={styles.lightning} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Just For You */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Just For You</Text>
          <TouchableOpacity>
            <Text style={styles.viewMore}>View More →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.justForYouList}>
          {justForYouWorkouts.map((it, i) => (
            <TouchableOpacity key={i} style={styles.justForYouItem}>
              <Image source={it.img} style={styles.jfThumb} />
              <View style={styles.justForYouContent}>
                <Text style={styles.justForYouTitle}>{it.title}</Text>
                <Text style={styles.justForYouMeta}>
                  {it.duration} • {it.level}
                </Text>
                <View style={styles.lightningRow}>
                  <Image source={require("../../assets/images/lightening.png")} style={styles.lightning} />
                  <Image source={require("../../assets/images/lightening.png")} style={styles.lightning} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stretch & Warm-Up */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Stretch & Warm-Up</Text>
          <TouchableOpacity>
            <Text style={styles.viewMore}>View More →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stretchGrid}>
          {stretchWorkouts.map((s, i) => (
            <TouchableOpacity key={i} style={styles.stretchCard}>
              <View>
                <Image source={s.img} style={styles.stretchImage} resizeMode="cover" />
                <View style={styles.stretchOverlay}>
                  <Text style={styles.stretchTitle}>{s.title}</Text>
                  <Text style={styles.stretchReps}>{s.reps}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Explore More */}
        <TouchableOpacity style={styles.exploreMore}>
          <View style={styles.exploreContent}>
            <Text style={styles.exploreTitle}>Explore More Workouts</Text>
            <Text style={styles.exploreSubtitle}>
              Discover new ways to train, challenge yourself, and reach your goals
            </Text>
          </View>
          <TouchableOpacity style={styles.exploreButton}>
            <Text style={styles.exploreButtonText}>View</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
