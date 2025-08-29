import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  useColorScheme,
} from 'react-native';
import { useRouter } from 'expo-router';
import OtpInput from '../../components/OtpInput';
import Button from '../../components/Button';

export default function OtpVerification() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [otp, setOtp] = useState('');

  const isDark = colorScheme === 'dark';
  const textColor = isDark ? '#fff' : '#000';

  const backgroundImage = isDark
    ? require('../../assets/images/otp-bg-dark.jpg')
    : require('../../assets/images/otp-bg-light.jpg');

  const handleVerify = () => {
    console.log('Final Verify Clicked OTP:', otp);
    router.push('../know-you-better');

    
  };

  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.container}>
        <Text style={[styles.title, { color: textColor }]}>OTP Verification</Text>

        <Text style={[styles.subtitle, { color: textColor }]}>
          We have sent an OTP to {'\n'}
          <Text style={styles.highlight}>(+1 310-555-7788)</Text>
        </Text>

        <OtpInput
          textColor={textColor}
          onFilled={(code: string) => {
            setOtp(code);
            console.log('OTP submitted:', code);
          }}
        />

        <Button
          title="Verify"
          backgroundColor="#00BFFF"
          textColor="#fff"
          onPress={handleVerify}
        />

        <Text style={[styles.resendText, { color: textColor }]}>
          Didn’t receive OTP?{' '}
          <Text style={styles.resendLink} onPress={() => console.log('Resend')}>
            Resend
          </Text>
        </Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingTop: 300,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Montserrat-SemiBold',
    textAlign: 'center',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'OpenSans-Regular',
    textAlign: 'center',
    marginBottom: -10,
  },
  highlight: {
    color: '#00AFFF',
    fontFamily: 'OpenSans-Regular',
  },
  resendText: {
    marginTop: 20,
    textAlign: 'center',
    fontFamily: 'OpenSans-Regular',
  },
  resendLink: {
    color: '#00AFFF',
    fontFamily: 'OpenSans-Regular',
  },
});
