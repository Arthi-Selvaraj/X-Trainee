import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,            // <--- ADD THIS
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  StatusBar,
  useColorScheme,
} from 'react-native';


const Colors = {
  light: {
    background: '#FFFFFF',
    cardBackground: '#FFFFFF',
    text: '#000000',
    textSecondary: '#666666',
    primary: '#00BFFF',
    inputBackground: '#F5F5F5',
    inputBorder: '#E0E0E0',
    shadow: 'rgba(0,0,0,0.1)',
  },
  dark: {
    background: '#000000',
    cardBackground: '#1A1A1A',
    text: '#FFFFFF',
    textSecondary: '#AAAAAA',
    primary: '#00BFFF',
    inputBackground: '#2A2A2A',
    inputBorder: '#333333',
    shadow: 'rgba(255,255,255,0.1)',
  }
};

export default function FitnessHome() {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');
  const [searchText, setSearchText] = useState('');
  const [activeTab, setActiveTab] = useState('Beginner');

  const theme = Colors[isDarkMode ? 'dark' : 'light'];

  const weekDays = [
    { day: 14, active: false },
    { day: 15, active: false },
    { day: 16, active: false },
    { day: 17, active: true },
    { day: 18, active: false },
    { day: 19, active: false },
    { day: 20, active: false },
  ];

  const workoutCategories = ['Beginner', 'Intermediate', 'Advanced'];
  
  const workouts = [
    {
      title: 'Full Body',
      duration: '25 mins',
      exercises: '25 Exercise',
    },
    {
      title: 'Chest',
      duration: '30 mins',
      exercises: '20 Exercise',
    },
  ];

  const justForYouWorkouts = [
    {
      title: 'Arm Building Circuit',
      duration: '8 mins',
      level: 'Intermediate',
    },
    {
      title: '7 Min Leg Workout',
      duration: '7 mins',
      level: 'Beginner',
    },
  ];

  const stretchWorkouts = [
    {
      title: 'Jumping Jacks',
      reps: '×30 reps',
    },
    {
      title: 'High Knees',
      reps: '×30 reps',
    },
  ];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 50,
      paddingBottom: 20,
    },
    logo: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    logoIcon: {
      fontSize: 24,
      color: theme.primary,
      marginRight: 5,
    },
    logoText: {
      fontSize: 24,
      fontWeight: '700',
      color: theme.text,
      fontFamily: 'Montserrat-Bold',
    },
    proButton: {
      backgroundColor: theme.primary,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
    },
    proIcon: {
      fontSize: 16,
      marginRight: 5,
    },
    proText: {
      color: '#FFFFFF',
      fontWeight: '600',
      fontFamily: 'OpenSans-SemiBold',
    },
    themeToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 20,
      paddingHorizontal: 20,
      display: 'none',
    },
    themeText: {
      color: theme.text,
      marginHorizontal: 10,
      fontFamily: 'OpenSans-Regular',
      display: 'none',
    },
   searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 45,
  },
    searchInput: {
      backgroundColor: theme.inputBackground,
      borderRadius: 25,
      paddingHorizontal: 30,
      paddingVertical: 12,
      fontSize: 16,
      color: theme.text,
      borderWidth: 1,
      borderColor: theme.inputBorder,
      fontFamily: 'OpenSans-Regular',
        flex: 1,
   
    },
     searchIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
    
  },

   micIcon: {
    width: 20,
    height: 20,
    marginLeft: 8,
  },
    scrollContent: {
      paddingBottom: 100,
    },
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
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.text,
      fontFamily: 'Montserrat-SemiBold',
    },
    viewMore: {
      color: theme.primary,
      fontSize: 14,
      fontFamily: 'OpenSans-Regular',
    },
    goalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    goalTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: theme.text,
      fontFamily: 'Montserrat-SemiBold',
    },
    goalPercentage: {
      fontSize: 16,
      color: theme.textSecondary,
      fontFamily: 'OpenSans-Regular',
    },
    weekDays: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginBottom: 16,
    },
    dayCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: theme.inputBackground,
    },
    activeDayCircle: {
      backgroundColor: theme.primary,
    },
    dayText: {
      color: theme.text,
      fontWeight: '600',
      fontFamily: 'OpenSans-SemiBold',
    },
    activeDayText: {
      color: '#FFFFFF',
    },
    stayActiveButton: {
      backgroundColor: theme.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 25,
      alignSelf: 'center',
    },
    stayActiveText: {
      color: '#FFFFFF',
      fontWeight: '600',
      fontFamily: 'OpenSans-SemiBold',
    },
    fullBodyCard: {
      backgroundColor: theme.primary,
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 20,
      marginBottom: 24,
      flexDirection: 'row',
      alignItems: 'center',
      shadowColor: 'rgba(0,0,0,0.2)',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    fullBodyContent: {
      flex: 1,
      marginRight: 16,
    },
    fullBodyTitle: {
      color: '#FFFFFF',
      fontSize: 20,
      fontWeight: '700',
      marginBottom: 4,
      fontFamily: 'Montserrat-Bold',
    },
    fullBodySubtitle: {
      color: '#FFFFFF',
      fontSize: 16,
      marginBottom: 8,
      fontFamily: 'OpenSans-Regular',
    },
    fullBodyDescription: {
      color: '#FFFFFF',
      fontSize: 12,
      marginBottom: 16,
      opacity: 0.9,
      fontFamily: 'OpenSans-Regular',
    },
    startNowButton: {
      backgroundColor: '#FFFFFF',
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 20,
      alignSelf: 'flex-start',
    },
    startNowText: {
      color: theme.primary,
      fontWeight: '600',
      fontFamily: 'OpenSans-SemiBold',
    },
    fullBodyImagePlaceholder: {
      width: 80,
      height: 80,
      backgroundColor: 'rgba(255,255,255,0.2)',
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    fullBodyImageText: {
      color: '#FFFFFF',
      fontSize: 12,
      fontFamily: 'OpenSans-Regular',
    },
    todaySessionRow: {
      flexDirection: 'row',
      marginBottom: 12,
    },
    sessionLabel: {
      color: theme.primary,
      fontSize: 16,
      fontWeight: '600',
      width: '40%',
      fontFamily: 'OpenSans-SemiBold',
    },
    sessionValue: {
      color: theme.text,
      fontSize: 16,
      flex: 1,
      fontFamily: 'OpenSans-Regular',
    },
    startButton: {
      backgroundColor: theme.primary,
      paddingVertical: 12,
      paddingHorizontal: 32,
      borderRadius: 25,
      alignSelf: 'flex-start',
      marginTop: 16,
    },
    startButtonText: {
      color: '#FFFFFF',
      fontWeight: '600',
      fontFamily: 'OpenSans-SemiBold',
    },
    categoryTabs: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      marginBottom: 16,
    },
    categoryTab: {
      paddingVertical: 10,
      paddingHorizontal: 20,
      borderRadius: 25,
      marginRight: 12,
      backgroundColor: theme.inputBackground,
    },
    activeCategoryTab: {
      backgroundColor: theme.primary,
    },
    categoryTabText: {
      color: theme.textSecondary,
      fontWeight: '500',
      fontFamily: 'OpenSans-Medium',
    },
    activeCategoryTabText: {
      color: '#FFFFFF',
    },
    workoutGrid: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      gap: 12,
    },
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
      alignItems: 'center',
    },
    workoutImagePlaceholder: {
      width: '100%',
      height: 80,
      backgroundColor: theme.inputBackground,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 12,
    },
    workoutImageText: {
      fontSize: 24,
    },
    workoutTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 8,
      textAlign: 'center',
      fontFamily: 'Montserrat-SemiBold',
    },
    workoutMeta: {
      fontSize: 12,
      color: theme.textSecondary,
      textAlign: 'center',
      marginBottom: 4,
      fontFamily: 'OpenSans-Regular',
    },
    lightningIcon: {
      color: theme.primary,
      fontSize: 16,
    },
    justForYouList: {
      paddingHorizontal: 20,
    },
    justForYouItem: {
      flexDirection: 'row',
      backgroundColor: theme.cardBackground,
      borderRadius: 16,
      padding: 16,
      marginBottom: 12,
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
      alignItems: 'center',
    },
    justForYouImagePlaceholder: {
      width: 60,
      height: 60,
      backgroundColor: theme.inputBackground,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 16,
    },
    justForYouContent: {
      flex: 1,
    },
    justForYouTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.text,
      marginBottom: 4,
      fontFamily: 'Montserrat-SemiBold',
    },
    justForYouMeta: {
      fontSize: 12,
      color: theme.textSecondary,
      marginBottom: 4,
      fontFamily: 'OpenSans-Regular',
    },
    doubleLightning: {
      color: theme.primary,
      fontSize: 14,
    },
    stretchGrid: {
      flexDirection: 'row',
      paddingHorizontal: 20,
      gap: 12,
    },
    stretchCard: {
      flex: 1,
      borderRadius: 16,
      overflow: 'hidden',
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 2,
    },
    stretchImagePlaceholder: {
      height: 100,
      justifyContent: 'flex-end',
      alignItems: 'flex-start',
      padding: 12,
    },
    stretchJumping: {
      backgroundColor: '#4CAF50',
    },
    stretchKnees: {
      backgroundColor: '#FF9800',
    },
    stretchTitle: {
      color: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
      textShadowColor: 'rgba(0,0,0,0.7)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
      fontFamily: 'Montserrat-SemiBold',
    },
    stretchReps: {
      color: '#FFFFFF',
      fontSize: 12,
      textShadowColor: 'rgba(0,0,0,0.7)',
      textShadowOffset: { width: 0, height: 1 },
      textShadowRadius: 2,
      fontFamily: 'OpenSans-Regular',
    },
    exploreMore: {
      backgroundColor: theme.text,
      borderRadius: 16,
      padding: 20,
      marginHorizontal: 20,
      marginBottom: 24,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    exploreContent: {
      flex: 1,
    },
    exploreTitle: {
      color: theme.background,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: 4,
      fontFamily: 'Montserrat-Bold',
    },
    exploreSubtitle: {
      color: theme.background,
      fontSize: 12,
      opacity: 0.8,
      fontFamily: 'OpenSans-Regular',
    },
    exploreButton: {
      backgroundColor: theme.background,
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderRadius: 20,
    },
    exploreButtonText: {
      color: theme.text,
      fontWeight: '600',
      fontFamily: 'OpenSans-SemiBold',
    },

     proIconImage: {
    width: 20,
    height: 20,
    marginRight: 6, // space between icon and text
  },

  
  
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
     <View style={styles.header}>
  {/* Left logo + app name */}
  <View style={styles.logo}>
    <Image
      source={require('../../assets/images/app-icon.png')}
      style={styles.logoIcon}
      resizeMode="contain"
    />
  </View>
  <TouchableOpacity style={styles.proButton}>
    <Image
      source={require('../../assets/images/crown.png')}
      style={styles.proIconImage} 
      resizeMode="contain"
    />
    <Text style={styles.proText}>Pro</Text>
  </TouchableOpacity>
</View>
      {/* Search */}
      <View style={styles.searchContainer}>
  {/* Search Icon */}
  <Image
    source={require('../../assets/images/search.png')}
    style={styles.searchIcon}
    resizeMode="contain"
  />

  {/* TextInput */}
  <TextInput
    style={styles.searchInput}
    placeholder="Search Workouts, Plans"
    placeholderTextColor="#888"
    value={searchText}
    onChangeText={setSearchText}
  />

  {/* Microphone Icon */}
  <TouchableOpacity onPress={() => console.log('Mic clicked')}>
    <Image
      source={require('../../assets/images/mic.png')}
      style={styles.micIcon}
      resizeMode="contain"
    />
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
            {weekDays.map((day, index) => (
              <TouchableOpacity 
                key={index}
                style={[styles.dayCircle, day.active && styles.activeDayCircle]}
              >
                <Text style={[styles.dayText, day.active && styles.activeDayText]}>
                  {day.day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          <TouchableOpacity style={styles.stayActiveButton}>
            <Text style={styles.stayActiveText}>Stay Active Today</Text>
          </TouchableOpacity>
        </View>

        {/* Full Body Challenge */}
        <TouchableOpacity style={styles.fullBodyCard}>
          <View style={styles.fullBodyContent}>
            <Text style={styles.fullBodyTitle}>FULL BODY</Text>
            <Text style={styles.fullBodySubtitle}>24/7 Fitness Challenge</Text>
            <Text style={styles.fullBodyDescription}>
              Start your body building journey by target all muscle groups and build your dream physique with our dynamic workout routine.
            </Text>
            <TouchableOpacity style={styles.startNowButton}>
              <Text style={styles.startNowText}>Start Now</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.fullBodyImagePlaceholder}>
            <Text style={styles.fullBodyImageText}>Workout Image</Text>
          </View>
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
          <TouchableOpacity style={styles.startButton}>
            <Text style={styles.startButtonText}>Start Now</Text>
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
              style={[
                styles.categoryTab,
                activeTab === category && styles.activeCategoryTab
              ]}
              onPress={() => setActiveTab(category)}
            >
              <Text style={[
                styles.categoryTabText,
                activeTab === category && styles.activeCategoryTabText
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        
        <View style={styles.workoutGrid}>
          {workouts.map((workout, index) => (
            <TouchableOpacity key={index} style={styles.workoutCard}>
              <View style={styles.workoutImagePlaceholder}>
                <Text style={styles.workoutImageText}>{index === 0 ? '🏋️‍♂️' : '💪'}</Text>
              </View>
              <Text style={styles.workoutTitle}>{workout.title}</Text>
              <Text style={styles.workoutMeta}>{workout.duration} • {workout.exercises}</Text>
              <Text style={styles.lightningIcon}>⚡</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Jest For You */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Jest For You</Text>
          <TouchableOpacity>
            <Text style={styles.viewMore}>View More →</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.justForYouList}>
          {justForYouWorkouts.map((item, index) => (
            <TouchableOpacity key={index} style={styles.justForYouItem}>
              <View style={styles.justForYouImagePlaceholder}>
                <Text style={styles.workoutImageText}>{index === 0 ? '💪' : '🦵'}</Text>
              </View>
              <View style={styles.justForYouContent}>
                <Text style={styles.justForYouTitle}>{item.title}</Text>
                <Text style={styles.justForYouMeta}>{item.duration} • {item.level}</Text>
                <Text style={styles.doubleLightning}>⚡⚡</Text>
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
          {stretchWorkouts.map((stretch, index) => (
            <TouchableOpacity key={index} style={styles.stretchCard}>
              <View style={[
                styles.stretchImagePlaceholder, 
                index === 0 ? styles.stretchJumping : styles.stretchKnees
              ]}>
                <Text style={styles.stretchTitle}>{stretch.title}</Text>
                <Text style={styles.stretchReps}>{stretch.reps}</Text>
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