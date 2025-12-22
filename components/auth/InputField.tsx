import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInputProps,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/colors';

interface InputFieldProps extends TextInputProps {
  label?: string;
  error?: string;
  isPassword?: boolean;
  variant?: 'default' | 'auth';
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  error,
  isPassword = false,
  variant = 'default',
  ...textInputProps
}) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isAuthVariant = variant === 'auth';

  return (
    <View style={styles.container}>
      {label && !isAuthVariant && (
        <Text style={[styles.label, { color: theme.text.primary }]}>{label}</Text>
      )}
      <View style={styles.inputContainer}>
        <TextInput
          style={[
            styles.input,
            isAuthVariant && styles.authInput,
            {
              backgroundColor: isAuthVariant ? '#FFFFFF' : theme.surface,
              borderColor: error ? theme.error : (isAuthVariant ? 'transparent' : theme.border),
              color: isAuthVariant ? '#4A4A4A' : theme.text.primary,
            },
          ]}
          placeholderTextColor={isAuthVariant ? '#9E9E9E' : theme.text.secondary}
          secureTextEntry={isPassword && !isPasswordVisible}
          autoCapitalize="none"
          autoCorrect={false}
          {...textInputProps}
        />
        {isPassword && (
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
          >
            <Ionicons 
              name={isPasswordVisible ? 'eye' : 'eye-off'} 
              size={20} 
              color={theme.text.secondary} 
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={[styles.errorText, { color: theme.error }]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputContainer: {
    position: 'relative',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  authInput: {
    height: 56,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 15,
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 12,
    marginTop: 4,
    marginLeft: 4,
    color: '#D32F2F',
  },
});
