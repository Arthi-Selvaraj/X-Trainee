import React from 'react';
import { View, Text, StyleSheet, Image, ImageBackground, useColorScheme } from 'react-native';
import { router } from 'expo-router';
import Button from '../../components/Button';
import Colors from '../../constants/Colors';

export default function KnowYouBetter() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const handleGetStarted = () => {
    router.push('/onboarding'); // change route as needed
  };

  return (
    <ImageBackground
      source={theme.background}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.content}>
        {/* Title */}
        <Text style={[styles.title, { color: theme.text }]}>
          We’d Like to Know You <Text style={styles.highlight}>Better</Text>
        </Text>

        {/* Subtitle */}
        <Text style={[styles.subtitle, { color: theme.text }]}>
          To give you the best training experience, we’ll ask a few quick questions 
          about your fitness goals, preferences, and needs.
        </Text>

        {/* Section intro */}
        <Text style={[styles.helperText,]}>
          This helps us tailor workouts just for you.
        </Text>

        {/* Bullet Points */}
        <View style={styles.bullets}>
          <View style={styles.bulletItem}>
            <Image source={require('../../assets/images/bullet.png')} style={styles.bulletIcon} />
            <Text style={[styles.bulletText, { color: theme.text }]}>
              Personalized Workout Plans
            </Text>
          </View>

          <View style={styles.bulletItem}>
            <Image source={require('../../assets/images/bullet.png')} style={styles.bulletIcon} />
            <Text style={[styles.bulletText, { color: theme.text }]}>
              Motivation That Matches You
            </Text>
          </View>

          <View style={styles.bulletItem}>
            <Image source={require('../../assets/images/bullet.png')} style={styles.bulletIcon} />
            <Text style={[styles.bulletText, { color: theme.text }]}>
              Smart Nutrition Suggestions
            </Text>
          </View>
        </View>

        {/* Button */}
        <Button
          title="Let’s Get Started"
          onPress={handleGetStarted}
          backgroundColor={theme.button}
          textColor={theme.buttonText}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
  },
  content: {
    marginBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 180,
    fontFamily: 'Montserrat-SemiBold',
  },
  highlight: {
    color: '#00BFFF',
    fontWeight: '200', 
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    fontFamily: 'OpenSans-Regular',
    
    
  },
  helperText: {
    fontSize: 16,
    textAlign: 'center',
    fontFamily: 'OpenSans-regular',
    marginBottom: 24,
     color: '#00BFFF',
     
  },
 bullets: {
  marginBottom: 30,
  alignItems: 'center',   
},
bulletItem: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: 12,
},
 bulletIcon: {
  width: 20,
  height: 20,
  marginRight: 10,
},
  bulletText: {
    fontSize: 16,
    fontFamily: 'OpenSans-Regular',
     textAlign: 'center',
  },
});
