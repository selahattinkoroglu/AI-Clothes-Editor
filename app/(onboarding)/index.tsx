import React, { useRef, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Dimensions,
  Animated,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OnboardingSlide } from '@/components/onboarding/OnboardingSlide';
import { Pagination } from '@/components/onboarding/Pagination';
import { AuthButton } from '@/components/auth/AuthButton';
import { useAuth } from '@/contexts/AuthContext';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/colors';

const { width } = Dimensions.get('window');

const slides = [
  {
    id: '1',
    title: '1. Upload Your Photo',
    description: 'Start by selecting your clearest mirror selfie for a perfect fit.',
    iconName: 'camera',
  },
  {
    id: '2',
    title: '2. See Your Combination',
    description: 'Try on thousands of items and styles in seconds with AI.',
    iconName: 'shirt',
  },
  {
    id: '3',
    title: '3. Get Your Score & Context',
    description: 'Let AI score your combo and discover the perfect occasion for your look.',
    iconName: 'star',
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding } = useAuth();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef<FlatList>(null);

  const viewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems[0]) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const scrollTo = () => {
    if (currentIndex < slides.length - 1) {
      slidesRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      handleGetStarted();
    }
  };

  const handleSkip = async () => {
    await completeOnboarding();
    router.replace('/(auth)/signup');
  };

  const handleGetStarted = async () => {
    await completeOnboarding();
    router.replace('/(auth)/signup');
  };

  return (
    <View style={styles.container}>
      <View style={styles.skipContainer}>
        {currentIndex < slides.length - 1 && (
          <TouchableOpacity onPress={handleSkip}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        data={slides}
        renderItem={({ item }) => <OnboardingSlide {...item} />}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        keyExtractor={(item) => item.id}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
        })}
        onViewableItemsChanged={viewableItemsChanged}
        viewabilityConfig={viewConfig}
        ref={slidesRef}
        scrollEventThrottle={32}
      />

      <View style={styles.bottomContainer}>
        <Pagination data={slides} scrollX={scrollX} />

        <View style={styles.buttonContainer}>
          <AuthButton
            variant="onboarding"
            title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
            onPress={scrollTo}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipContainer: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 16,
    height: 60,
    position: 'absolute',
    top: 0,
    right: 0,
    zIndex: 10,
  },
  skipText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomContainer: {
    paddingHorizontal: 32,
    paddingBottom: 50,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  buttonContainer: {
    marginTop: 20,
  },
});
