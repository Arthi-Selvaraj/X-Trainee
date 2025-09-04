// app/(auth)/onboarding.tsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  SafeAreaView,
  Dimensions,
  ScrollView,
  useColorScheme,
} from "react-native";
import { useRouter } from "expo-router";
import { RulerPicker } from "react-native-ruler-picker";
import Swiper from "react-native-swiper";
import { Feather } from "@expo/vector-icons";

import MaleImg from "../../assets/images/male.png";
import FemaleImg from "../../assets/images/female.png";

const { width } = Dimensions.get("window");

// ---------- conversions ----------
const kgToLbs = (kg: number) => +(kg * 2.2046226218).toFixed(1);
const lbsToKg = (lbs: number) => +(lbs / 2.2046226218).toFixed(1);
const cmToIn = (cm: number) => +(cm / 2.54).toFixed(1);
const inToCm = (inch: number) => +(inch * 2.54).toFixed(1);

// ---------- theme ----------
const Palettes = {
  light: {
    bg: "#F6F7F9",
    card: "#FFFFFF",
    text: "#111111",
    textSecondary: "#666666",
    border: "#E6E6E6",
    primary: "#11A8FD",
    chip: "#F0F3F6",
    disabled: "#BBBBBB",
    progressInactive: "#D0D0D0",
  },
  dark: {
    bg: "#0B0B0B",
    card: "#161616",
    text: "#FFFFFF",
    textSecondary: "#BDBDBD",
    border: "#2B2B2B",
    primary: "#11A8FD",
    chip: "#1F1F1F",
    disabled: "#777777",
    progressInactive: "#2C2C2C",
  },
};
type Theme = typeof Palettes.light;

const createStyles = (T: Theme) =>
  StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: T.bg },
    scrollContainer: { flex: 1 },

    // Header / progress
    progressContainer: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 15,
      paddingVertical: 12,
    },
    iconBtn: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: "center",
      justifyContent: "center",
    },
    backButton: {}, // presence for TS
    disabledButton: { opacity: 0.3 },
    backButtonText: {
      fontSize: 24,
      fontWeight: "bold",
      color: T.text,
      lineHeight: 24,
      textAlignVertical: "center",
    },
    progressBarContainer: {
      flexDirection: "row",
      alignItems: "center",
      flex: 1,
      marginHorizontal: 12,
      gap: 6,
    },
    progressSegment: { height: 6, borderRadius: 3, flex: 1 },
    skipButton: {}, // presence for TS
    skipButtonText: { fontSize: 16, fontWeight: "600", color: T.text, lineHeight: 20 },

    // slides
    page: {
      flex: 1,
      paddingHorizontal: 20,
      paddingBottom: 20,
      justifyContent: "flex-start",
      alignItems: "center",
    },
    title: {
      fontSize: 28,
      textAlign: "center",
      marginBottom: 24,
      color: T.text,
      fontFamily: "Montserrat-SemiBold",
    },

    // gender carousel
    genderSlide: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
    },
    genderWrapper: {
      alignItems: "center",
      justifyContent: "flex-end",
      height: 350,
      position: "relative",
    },
    ellipse: {
      width: 180,
      height: 180, // create a circle, then squash
      backgroundColor: T.primary,
      borderRadius: 90,
      position: "absolute",
      bottom: -50, // push it a bit below the wrapper bottom
      opacity: 0.6,
      transform: [{ scaleY: 0.3 }], // squash vertically → horizontal ellipse
    },
    genderPic: {
      width: 200,
      height: 300,
      zIndex: 2,
    },
    genderPlaceholder: {
      width: 200,
      height: 300,
      backgroundColor: T.card,
      borderRadius: 20,
      justifyContent: "center",
      alignItems: "center",
      zIndex: 2,
      borderWidth: 2,
      borderColor: T.border,
    },
    genderPlaceholderText: {
      fontSize: 24,
      fontWeight: "bold",
      color: T.primary,
    },
    genderLabel: {
      fontSize: 20,
      fontWeight: "bold",
      marginTop: 20,
      color: T.text,
    },
    swiperContainer: {
      height: 400,
      width: "100%",
    },
    swiperDot: {
      backgroundColor: T.progressInactive,
      width: 8,
      height: 8,
      borderRadius: 4,
      marginHorizontal: 3,
    },
    swiperActiveDot: {
      backgroundColor: T.primary,
      width: 8,
      height: 8,
      borderRadius: 4,
      marginHorizontal: 3,
    },

    // options list
    optionsWrapper: { width: "100%", marginTop: 10 },
    option: {
      paddingVertical: 14,
      borderRadius: 8,
      marginVertical: 6,
      width: "100%",
      alignItems: "center",
      backgroundColor: T.card,
      borderWidth: 1,
      borderColor: T.border,
    },
    optionSelected: { backgroundColor: T.primary, borderColor: T.primary },
    optionText: { fontSize: 16, color: T.text },

    // next button
    nextButton: {
      marginTop: "auto",
      backgroundColor: T.primary,
      paddingVertical: 12,
      borderRadius: 10,
      width: "100%",
      alignItems: "center",
    },
    nextButtonText: {
      color: "#fff",
      fontSize: 18,
      fontWeight: "600",
      fontFamily: "OpenSans-Regular",
    },

    // height/weight styles
    hwWrap: { paddingHorizontal: 24, paddingTop: 4, paddingBottom: 16, flexGrow: 1 },
    bigTitle: {
      fontSize: 25,
      fontWeight: "400",
      fontFamily: "Montserrat-SemiBold",
      color: T.text,
      marginBottom: 15,
      textAlign: "center",
    },
    section: { backgroundColor: "transparent", marginBottom: 10 },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10,
    },
    label: { fontSize: 18, fontWeight: "700", color: T.text },
    segment: {
      flexDirection: "row",
      backgroundColor: T.chip,
      borderRadius: 20,
      overflow: "hidden",
      borderWidth: 1,
      borderColor: T.border,
    },
    segmentBtn: { paddingVertical: 6, paddingHorizontal: 12 },
    segmentActive: { backgroundColor: T.primary },
    segmentText: { fontSize: 14, color: T.text, fontWeight: "600" },
    segmentTextActive: { color: "#fff" },
    valueRow: {
      flexDirection: "row",
      alignItems: "flex-end",
      justifyContent: "center",
      marginBottom: 4,
    },
    valueNumber: { fontSize: 42, fontWeight: "800", color: T.primary },
    valueUnit: { fontSize: 20, color: T.textSecondary, marginHorizontal: 6 },

    footerSticky: {
      flexDirection: "row",
      gap: 15,
      paddingTop: 16,
      paddingBottom: 24,
      marginBottom: 10,
    },
    cta: {
      flex: 1,
      paddingVertical: 14,
      borderRadius: 10,
      alignItems: "center",
      justifyContent: "center",
    },
    ctaGhost: { borderWidth: 1.5, borderColor: T.primary },
    ctaGhostText: { color: T.primary, fontWeight: "700", fontSize: 16 },
    ctaPrimary: { backgroundColor: T.primary },
    ctaPrimaryText: { color: "#fff", fontWeight: "700", fontSize: 16 },
    ctaText: { fontSize: 16, color: T.text },
  });

// ==================================
// Gender Swiper Component
// ==================================
function GenderSwiper({
  T,
  styles,
  onGenderSelect,
  genderAnim,
  initial = "male",
}: {
  T: Theme;
  styles: ReturnType<typeof createStyles>;
  onGenderSelect: (gender: "male" | "female") => void;
  genderAnim: Animated.Value;
  initial?: "male" | "female";
}) {
  const [selectedIndex, setSelectedIndex] = useState(initial === "male" ? 0 : 1);

  useEffect(() => {
    onGenderSelect(selectedIndex === 0 ? "male" : "female");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleIndexChanged = (index: number) => {
    setSelectedIndex(index);
    const gender = index === 0 ? "male" : "female";
    onGenderSelect(gender);

    Animated.sequence([
      Animated.timing(genderAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.spring(genderAnim, { toValue: 0, friction: 3, useNativeDriver: true }),
    ]).start();
  };

  return (
    <View style={styles.swiperContainer}>
      <Swiper
        index={selectedIndex}
        showsPagination
        loop={false}
        onIndexChanged={handleIndexChanged}
        dotStyle={styles.swiperDot}
        activeDotStyle={styles.swiperActiveDot}
        paginationStyle={{ bottom: -30 }} // move dots below labels
      >
        {/* Male */}
        <View style={styles.genderSlide}>
          <View style={styles.genderWrapper}>
            <View style={styles.ellipse} />
            <Animated.Image
              source={MaleImg}
              style={[
                styles.genderPic,
                {
                  transform: [
                    {
                      scale: genderAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.06],
                      }),
                    },
                  ],
                },
              ]}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.genderLabel}>MALE</Text>
        </View>

        {/* Female */}
        <View style={styles.genderSlide}>
          <View style={styles.genderWrapper}>
            <View style={styles.ellipse} />
            <Animated.Image
              source={FemaleImg}
              style={[
                styles.genderPic,
                {
                  transform: [
                    {
                      scale: genderAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.06],
                      }),
                    },
                  ],
                },
              ]}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.genderLabel}>FEMALE</Text>
        </View>
      </Swiper>
    </View>
  );
}

// ==================================
// Last slide: Height & Weight screen
// ==================================
function HeightWeightScreen({
  onCancel,
  onSave,
  T,
  styles,
}: {
  onCancel: () => void;
  onSave: (data: {
    weightKg: number;
    heightCm: number;
    unitWeight: "kg" | "lbs";
    unitHeight: "cm" | "ft";
  }) => void;
  T: Theme;
  styles: ReturnType<typeof createStyles>;
}) {
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(175);

  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("lbs");
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("ft");

  const weightDisplay = useMemo(
    () => (weightUnit === "kg" ? weightKg : kgToLbs(weightKg)),
    [weightKg, weightUnit]
  );
  const heightInches = useMemo(() => cmToIn(heightCm), [heightCm]);
  const feet = Math.floor(heightInches / 12);
  const inch = Math.round(heightInches - feet * 12);

  return (
    <View style={{ width }}>
      <View style={styles.hwWrap}>
        <Text style={styles.bigTitle}>Tell Us About Your Body</Text>

        {/* WEIGHT */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Weight</Text>
            <View style={styles.segment}>
              <TouchableOpacity
                onPress={() => setWeightUnit("kg")}
                style={[styles.segmentBtn, weightUnit === "kg" && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, weightUnit === "kg" && styles.segmentTextActive]}>
                  Kg
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setWeightUnit("lbs")}
                style={[styles.segmentBtn, weightUnit === "lbs" && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, weightUnit === "lbs" && styles.segmentTextActive]}>
                  lbs
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.valueRow}>
            <Text style={styles.valueNumber}>{weightDisplay.toFixed(1)}</Text>
            <Text style={styles.valueUnit}>{weightUnit}</Text>
          </View>

          <RulerPicker
            width={width - 48}
            height={120}
            min={weightUnit === "kg" ? 30 : 66}
            max={weightUnit === "kg" ? 200 : 440}
            step={weightUnit === "kg" ? 0.5 : 1}
            fractionDigits={1}
            initialValue={weightDisplay}
            indicatorColor={T.primary}
            longStepColor={T.textSecondary}
            shortStepColor={T.border}
            valueTextStyle={{ color: "transparent", fontSize: 1 }}
            onValueChange={(v) => {
              const n = Number(v);
              setWeightKg(weightUnit === "kg" ? n : lbsToKg(n));
            }}
          />
        </View>

        {/* HEIGHT */}
        <View style={[styles.section, { marginTop: 20 }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.label}>Height</Text>
            <View style={styles.segment}>
              <TouchableOpacity
                onPress={() => setHeightUnit("cm")}
                style={[styles.segmentBtn, heightUnit === "cm" && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, heightUnit === "cm" && styles.segmentTextActive]}>
                  Cm
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setHeightUnit("ft")}
                style={[styles.segmentBtn, heightUnit === "ft" && styles.segmentActive]}
              >
                <Text style={[styles.segmentText, heightUnit === "ft" && styles.segmentTextActive]}>
                  ft
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.valueRow}>
            {heightUnit === "cm" ? (
              <>
                <Text style={styles.valueNumber}>{heightCm.toFixed(0)}</Text>
                <Text style={styles.valueUnit}>cm</Text>
              </>
            ) : (
              <>
                <Text style={styles.valueNumber}>{feet}</Text>
                <Text style={styles.valueUnit}> ft </Text>
                <Text style={styles.valueNumber}>{inch}</Text>
                <Text style={styles.valueUnit}> in</Text>
              </>
            )}
          </View>

          {heightUnit === "ft" ? (
            <RulerPicker
              width={width - 48}
              height={120}
              min={48}
              max={96}
              step={1}
              fractionDigits={0}
              initialValue={heightInches}
              indicatorColor={T.primary}
              longStepColor={T.textSecondary}
              shortStepColor={T.border}
              valueTextStyle={{ color: "transparent", fontSize: 1 }}
              onValueChange={(v) => setHeightCm(inToCm(Number(v)))}
            />
          ) : (
            <RulerPicker
              width={width - 48}
              height={120}
              min={120}
              max={220}
              step={1}
              fractionDigits={0}
              initialValue={heightCm}
              indicatorColor={T.primary}
              longStepColor={T.textSecondary}
              shortStepColor={T.border}
              valueTextStyle={{ color: "transparent", fontSize: 1 }}
              onValueChange={(v) => setHeightCm(Number(v))}
            />
          )}
        </View>

        {/* FOOTER */}
        <View style={styles.footerSticky}>
          <TouchableOpacity style={[styles.cta, styles.ctaGhost]} onPress={onCancel}>
            <Text style={[styles.ctaText, styles.ctaGhostText]}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.cta, styles.ctaPrimary]}
            onPress={() =>
              onSave({ weightKg, heightCm, unitWeight: weightUnit, unitHeight: heightUnit })
            }
          >
            <Text style={[styles.ctaText, styles.ctaPrimaryText]}>Save</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// =======================
// MAIN ONBOARDING SCREEN
// =======================
export default function Onboarding() {
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [genderAnim] = useState(new Animated.Value(0));
  const [currentIndex, setCurrentIndex] = useState(0);
  const isGenderPage = currentIndex === 0;
  const scrollViewRef = useRef<ScrollView>(null);
  const router = useRouter();

  const scheme = useColorScheme();
  const T = Palettes[scheme === "dark" ? "dark" : "light"];
  const styles = useMemo(() => createStyles(T), [T]);

  // gender + 7 Qs + height/weight
  const totalScreens = 10;

  const handleAnswer = (key: string, value: any) =>
    setAnswers((a) => ({ ...a, [key]: value }));

  const goToNextSlide = () => {
    if (currentIndex < totalScreens - 1) {
      const nextIndex = currentIndex + 1;
      scrollViewRef.current?.scrollTo({ x: nextIndex * width, animated: true });
      setCurrentIndex(nextIndex);
    }
  };

  const goToPrevSlide = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      scrollViewRef.current?.scrollTo({ x: prevIndex * width, animated: true });
      setCurrentIndex(prevIndex);
    }
  };

  const onScroll = (e: any) => {
    const slideIndex = Math.round(e.nativeEvent.contentOffset.x / width);
    if (slideIndex !== currentIndex) setCurrentIndex(slideIndex);
  };

  const ProgressBar = () => (
    <View style={styles.progressContainer}>
      <TouchableOpacity
        style={[styles.iconBtn, styles.backButton, currentIndex === 0 && styles.disabledButton]}
        onPress={goToPrevSlide}
        disabled={currentIndex === 0}
        activeOpacity={0.8}
      >
        <Feather name="chevron-left" size={24} color={T.text} />
      </TouchableOpacity>

      <View style={styles.progressBarContainer}>
        {Array.from({ length: totalScreens }, (_, i) => (
          <View
            key={i}
            style={[
              styles.progressSegment,
              { backgroundColor: i <= currentIndex ? T.primary : T.progressInactive },
            ]}
          />
        ))}
      </View>

      <TouchableOpacity
        style={[styles.iconBtn, styles.skipButton]}
        onPress={() => router.replace("/(tabs)")}
        activeOpacity={0.8}
      >
        <Text style={styles.skipButtonText}>Skip</Text>
      </TouchableOpacity>
    </View>
  );

  // pre-select gender so Next is available immediately
  useEffect(() => {
    setAnswers((a) => (a.gender ? a : { ...a, gender: "male" }));
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ProgressBar />

      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        style={styles.scrollContainer}
        scrollEnabled={!isGenderPage} // lock outer scroll on gender page
      >
        {/* 1) GENDER (with Swiper) */}
        <View style={[styles.page, { width }]}>
          <Text style={styles.title}>What's your gender?</Text>

          <GenderSwiper
            T={T}
            styles={styles}
            onGenderSelect={(gender) => handleAnswer("gender", gender)}
            genderAnim={genderAnim}
            initial={(answers.gender as "male" | "female") || "male"}
          />

          {answers.gender && (
            <TouchableOpacity style={styles.nextButton} onPress={goToNextSlide}>
              <Text style={styles.nextButtonText}>Next</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* 2..8) Other questions */}
        <QuestionScreen
          T={T}
          styles={styles}
          question="What is your age group?"
          options={["Under 18", "18–24", "25–34", "35–44", "45+"]}
          selected={answers.age}
          onSelect={(v) => handleAnswer("age", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="Please choose your focus areas"
          options={["Full Body", "Arms", "Chest", "Abs", "Leg"]}
          selected={answers.focus}
          onSelect={(v) => handleAnswer("focus", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="What are your main fitness goals?"
          options={["Weight Lose", "Gain Muscle", "Stay Active"]}
          selected={answers.goal}
          onSelect={(v) => handleAnswer("goal", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="What motivates you the most?"
          options={[
            "Seeing visible results",
            "Competing with others",
            "Achieving personal goals",
            "Feeling strong",
          ]}
          selected={answers.motivation}
          onSelect={(v) => handleAnswer("motivation", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="How often do you currently work out?"
          options={["I'm a beginner", "1–2 days/week", "3–4 days/week", "5+ days/week"]}
          selected={answers.frequency}
          onSelect={(v) => handleAnswer("frequency", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="Where do you prefer to train?"
          options={["At home", "At the gym", "Outdoors", "Anywhere – I'm flexible"]}
          selected={answers.location}
          onSelect={(v) => handleAnswer("location", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="Do you have any injuries or health conditions?"
          options={["Yes", "No"]}
          selected={answers.health}
          onSelect={(v) => handleAnswer("health", v)}
          onNext={goToNextSlide}
          width={width}
        />
        <QuestionScreen
          T={T}
          styles={styles}
          question="How much time can you commit to training each day?"
          options={["Under 15 minutes", "15–30 minutes", "30–45 minutes", "1 hour or more"]}
          selected={answers.time}
          onSelect={(v) => handleAnswer("time", v)}
          onNext={goToNextSlide}
          width={width}
        />

        {/* 10) HEIGHT & WEIGHT */}
        <HeightWeightScreen
          T={T}
          styles={styles}
          onCancel={() => router.back()}
          onSave={(data) => {
            setAnswers((a) => ({ ...a, ...data }));
            router.replace("/plan-ready");
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

function QuestionScreen({
  question,
  options,
  onSelect,
  selected,
  onNext,
  width,
  styles,
}: {
  question: string;
  options: string[];
  onSelect: (v: string) => void;
  selected?: string;
  onNext?: () => void;
  width: number;
  styles: ReturnType<typeof createStyles>;
  T: Theme;
}) {
  return (
    <View style={[styles.page, { width }]}>
      <Text style={styles.title}>{question}</Text>

      <View style={styles.optionsWrapper}>
        {options.map((opt) => {
          const active = selected === opt;
          return (
            <TouchableOpacity
              key={opt}
              style={[styles.option, active && styles.optionSelected]}
              onPress={() => onSelect(opt)}
              activeOpacity={0.9}
            >
              <Text style={[styles.optionText, active && { color: "#fff" }]}>{opt}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {selected && onNext && (
        <TouchableOpacity style={styles.nextButton} onPress={onNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
