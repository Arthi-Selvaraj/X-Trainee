import React, { useRef, useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export default function OtpInput({
  onFilled,
  textColor = '#000',
}: {
  onFilled: (code: string) => void;
  textColor?: string;
}) {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef<Array<TextInput | null>>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1]?.focus();
    }

    if (newOtp.every((digit) => digit !== '')) {
      onFilled(newOtp.join(''));
    }
  };

  return (
    <View style={styles.otpContainer}>
      {otp.map((digit, index) => (
        <TextInput
          key={index}
          ref={(ref) => {
            inputs.current[index] = ref;
          }}
          style={[styles.otpInput, { color: textColor }]}
          keyboardType="number-pad"
          maxLength={1}
          value={digit}
          onChangeText={(text) => handleChange(text, index)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 24,
  },
  otpInput: {
    width: 40,
    height: 45,
    borderBottomWidth: 2,
    borderColor: '#00AFFF',
    fontSize: 20,
    textAlign: 'center',
  },
});
