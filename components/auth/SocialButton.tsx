import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';

interface SocialButtonProps {
  provider: 'google' | 'apple';
  onPress: () => void;
  type?: 'signin' | 'signup';
}

export const SocialButton: React.FC<SocialButtonProps> = ({
  provider,
  onPress,
  type = 'signup',
}) => {
  const isGoogle = provider === 'google';
  const buttonText = type === 'signup'
    ? (isGoogle ? 'Continue with Google' : 'Continue with Apple')
    : (isGoogle ? 'Sign in with Google' : 'Sign in with Apple');

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Image
        source={isGoogle ? require('@/assets/images/google.png') : require('@/assets/images/apple.png')}
        style={styles.icon}
        resizeMode="contain"
      />
      <Text style={styles.buttonText}>{buttonText}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
    paddingHorizontal: 20,
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 12,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4A4A4A',
  },
});
