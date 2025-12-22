import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
  Pressable,
  Platform,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

export default function HomeScreen() {
  const router = useRouter();

  const handleTryWithPhoto = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Please allow access to your photo library');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [3, 4],
        quality: 1,
      });

      if (!result.canceled) {
        Alert.alert('Photo Selected', 'AI processing will be integrated here');
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select photo');
    }
  };

  const handleTryWithPartner = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Please allow access to your photo library');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [3, 4],
        quality: 1,
      });

      if (!result.canceled) {
        Alert.alert('Partner Photo Selected', 'AI processing will be integrated here');
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to select photo');
    }
  };

  return (
    <ImageBackground
      source={require('@/assets/images/purple_background.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <Image
              source={require('@/assets/images/logoblackfont.png')}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.appTitle}>Prepare for a touch of brilliance!</Text>
        </View>

        {/* Placeholder: Recent Activity Section */}
        {/* TODO: Add recent outfit tries, saved items, and quick actions */}

        {/* Action Cards */}
        <View style={styles.cardsContainer}>
          {/* Try With Your Photo Card */}
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={handleTryWithPhoto}
          >
            <View style={[styles.iconCircle, styles.purpleCircle]}>
              <Ionicons name="camera" size={36} color="#FFFFFF" />
            </View>
            <Text style={styles.cardTitle}>Try With Your Photo</Text>
            <Text style={styles.cardSubtitle}>
              See how outfits look on you
            </Text>
          </Pressable>

          {/* Try With Your Partner Card */}
          <Pressable
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
            onPress={handleTryWithPartner}
          >
            <View style={[styles.iconCircle, styles.blueCircle]}>
              <Ionicons name="people" size={36} color="#FFFFFF" />
            </View>
            <Text style={styles.cardTitle}>Try With Your Partner</Text>
            <Text style={styles.cardSubtitle}>
              Help your partner find the perfect outfit
            </Text>
          </Pressable>
        </View>

        {/* Placeholder: Quick Stats Section */}
        {/* TODO: Add user statistics - outfits tried, saved, shared */}

        {/* Placeholder: Recommended Styles Section */}
        {/* TODO: AI-powered style recommendations based on user preferences */}
      </ScrollView>

      {/* Bottom Navigation */}
      <BlurView intensity={100} tint="light" style={styles.bottomNav}>
        <View style={styles.navContent}>
          <TouchableOpacity style={styles.navItem}>
            <View style={[styles.navIconCircle, styles.navIconCircleActive]}>
              <Ionicons name="home" size={22} color="#ffffffff" />
            </View>
            <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/explore')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/saved')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="heart" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Saved</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/profile')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="person" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </BlurView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 50,
  },
  logoCircle: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoImage: {
    width: 90,
    height: 90,
  },
  appTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A4A4A',
    letterSpacing: 1,
  },
  cardsContainer: {
    gap: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  purpleCircle: {
    backgroundColor: '#9B6FB9',
  },
  blueCircle: {
    backgroundColor: '#6FB9D9',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginBottom: 8,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6B6B6B',
    textAlign: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  navContent: {
    flexDirection: 'row',
    paddingVertical: 18,
    paddingBottom: 30,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  navIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navIconCircleActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  navText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  navTextActive: {
    fontWeight: '700',
  },
});
