import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

interface OnboardingSlideProps {
  title: string;
  description: string;
  image?: any;
  emoji?: string;
  iconName?: keyof typeof Ionicons.glyphMap;
}

export const OnboardingSlide: React.FC<OnboardingSlideProps> = ({
  title,
  description,
  image,
  emoji,
  iconName,
}) => {
  return (
    <ImageBackground
      source={require('@/assets/images/purple_background.jpg')}
      style={[styles.container, { width }]}
      resizeMode="cover"
    >
      <View style={styles.iconCircle}>
        {image ? (
          <Image source={image} style={styles.image} resizeMode="contain" />
        ) : iconName ? (
          <Ionicons name={iconName} size={64} color="#4A4A4A" />
        ) : (
          <Ionicons name="camera" size={64} color="#4A4A4A" />
        )}
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  image: {
    width: 70,
    height: 70,
  },
  emoji: {
    fontSize: 64,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
    color: '#4A4A4A',
  },
  description: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    color: '#6B6B6B',
  },
});
