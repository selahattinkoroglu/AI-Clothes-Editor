import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ActivityIndicator,
  PressableProps,
} from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/colors';

interface AuthButtonProps extends Omit<PressableProps, 'onPress'> {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'onboarding';
  loading?: boolean;
  disabled?: boolean;
}

export const AuthButton: React.FC<AuthButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  ...pressableProps
}) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const isDisabled = disabled || loading;

  const getBackgroundColor = (pressed: boolean) => {
    if (isDisabled) return theme.button.disabled;

    if (variant === 'onboarding') {
      return pressed ? '#7B3FA3' : '#FFFFFF'; // Deep purple when pressed
    }

    if (variant === 'primary') {
      return pressed ? '#333333' : theme.button.primary;
    }

    return theme.button.secondary;
  };

  const getTextColor = (pressed: boolean) => {
    if (isDisabled) return theme.text.disabled;

    if (variant === 'onboarding') {
      return pressed ? '#FFFFFF' : '#4A4A4A'; // White text when pressed
    }

    if (variant === 'primary') {
      return colorScheme === 'light' ? '#FFFFFF' : '#000000';
    }

    return theme.text.primary;
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: getBackgroundColor(pressed) },
        isDisabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      {...pressableProps}
    >
      {({ pressed }) => (
        loading ? (
          <ActivityIndicator color={getTextColor(pressed)} />
        ) : (
          <Text style={[styles.buttonText, { color: getTextColor(pressed) }]}>
            {title}
          </Text>
        )
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },
});
