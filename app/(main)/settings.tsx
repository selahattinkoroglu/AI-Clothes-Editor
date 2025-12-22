import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { getUserSettings, updateUserSettings } from '@/services/api/profileService';
import { UserSettings } from '@/services/types';
import { InputField } from '@/components/auth/InputField';

const SettingsScreen: React.FC = () => {
  const router = useRouter();
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [allowPushNotifications, setAllowPushNotifications] = useState(true);
  const [isPublicProfile, setIsPublicProfile] = useState(true);
  const [language, setLanguage] = useState('English');

  const languages = ['English', 'Spanish', 'French', 'German', 'Turkish', 'Japanese'];

  // Fetch settings on mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const data = await getUserSettings();
        setSettings(data);
        setDisplayName(data.displayName);
        setBio(data.bio);
        setAllowPushNotifications(data.allowPushNotifications);
        setIsPublicProfile(data.isPublicProfile);
        setLanguage(data.language);
      } catch (error) {
        console.error('Error fetching settings:', error);
        Alert.alert('Error', 'Failed to load settings');
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleSave = async () => {
    if (!displayName.trim()) {
      Alert.alert('Validation Error', 'Display Name is required');
      return;
    }

    try {
      setSaving(true);
      const response = await updateUserSettings({
        displayName: displayName.trim(),
        bio: bio.trim(),
        allowPushNotifications,
        isPublicProfile,
        language,
      });

      if (response.success) {
        Alert.alert(
          'Success',
          'Settings updated successfully',
          [
            {
              text: 'OK',
              onPress: () => router.back(),
            },
          ]
        );
      } else {
        Alert.alert('Error', response.message || 'Failed to update settings');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      Alert.alert('Error', 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <ImageBackground
        source={require('@/assets/images/purple_background.jpg')}
        style={styles.container}
        resizeMode="cover"
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#9B6FB9" />
          <Text style={styles.loadingText}>Loading settings...</Text>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground
      source={require('@/assets/images/purple_background.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>Account Settings</Text>
          <Text style={styles.subtitle}>Manage your preferences</Text>
        </View>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Information Section */}
        <BlurView intensity={80} tint="light" style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="person-circle-outline" size={24} color="#9B6FB9" />
            <Text style={styles.sectionTitle}>Profile Information</Text>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Display Name</Text>
            <InputField
              value={displayName}
              onChangeText={setDisplayName}
              placeholder="Enter your display name"
              autoCapitalize="words"
              secureTextEntry={false}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Bio</Text>
            <InputField
              value={bio}
              onChangeText={setBio}
              placeholder="Tell us about yourself"
              autoCapitalize="sentences"
              secureTextEntry={false}
              multiline
              numberOfLines={3}
            />
          </View>
        </BlurView>

        {/* Privacy Section */}
        <BlurView intensity={80} tint="light" style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark-outline" size={24} color="#9B6FB9" />
            <Text style={styles.sectionTitle}>Privacy</Text>
          </View>

          {/* Push Notifications Toggle */}
          <View style={styles.toggleContainer}>
            <View style={styles.toggleInfo}>
              <Ionicons name="notifications-outline" size={20} color="#4A4A4A" />
              <View style={styles.toggleTextContainer}>
                <Text style={styles.toggleLabel}>Push Notifications</Text>
                <Text style={styles.toggleDescription}>
                  Receive notifications about updates and activity
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.toggleButton, allowPushNotifications && styles.toggleButtonActive]}
              onPress={() => setAllowPushNotifications(!allowPushNotifications)}
              activeOpacity={0.7}
            >
              <View style={[styles.toggleDot, allowPushNotifications && styles.toggleDotActive]} />
            </TouchableOpacity>
          </View>

          {/* Public Profile Toggle */}
          <View style={[styles.toggleContainer, styles.toggleContainerLast]}>
            <View style={styles.toggleInfo}>
              <Ionicons name="earth-outline" size={20} color="#4A4A4A" />
              <View style={styles.toggleTextContainer}>
                <Text style={styles.toggleLabel}>Public Profile</Text>
                <Text style={styles.toggleDescription}>
                  Allow others to see your profile and outfits
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={[styles.toggleButton, isPublicProfile && styles.toggleButtonActive]}
              onPress={() => setIsPublicProfile(!isPublicProfile)}
              activeOpacity={0.7}
            >
              <View style={[styles.toggleDot, isPublicProfile && styles.toggleDotActive]} />
            </TouchableOpacity>
          </View>
        </BlurView>

        {/* Preferences Section */}
        <BlurView intensity={80} tint="light" style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="options-outline" size={24} color="#9B6FB9" />
            <Text style={styles.sectionTitle}>Preferences</Text>
          </View>

          <View style={styles.selectorContainer}>
            <Text style={styles.selectorLabel}>Language</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.languageScroll}
              contentContainerStyle={styles.languageScrollContent}
            >
              {languages.map((lang) => (
                <TouchableOpacity
                  key={lang}
                  style={[
                    styles.languageChip,
                    language === lang && styles.languageChipActive,
                  ]}
                  onPress={() => setLanguage(lang)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.languageText,
                      language === lang && styles.languageTextActive,
                    ]}
                  >
                    {lang}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </BlurView>

        {/* Email Display (Read-only) */}
        <BlurView intensity={80} tint="light" style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="mail-outline" size={24} color="#9B6FB9" />
            <Text style={styles.sectionTitle}>Email</Text>
          </View>
          <View style={styles.readOnlyContainer}>
            <Text style={styles.readOnlyText}>{settings?.email || 'No email provided'}</Text>
            <Ionicons name="lock-closed-outline" size={16} color="#9B6FB9" />
          </View>
          <Text style={styles.readOnlyHint}>
            Email cannot be changed. Contact support for assistance.
          </Text>
        </BlurView>

        {/* Save Button */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.8}
          style={styles.saveButtonContainer}
        >
          <LinearGradient
            colors={['#008e39ff', '#1cb635ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.saveButton}
          >
            {saving ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.saveButtonText}>Save Changes</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        {/* Placeholder: Advanced Settings */}
        {/* TODO: Add account deletion, data export, connected accounts */}
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 60,
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(16, 16, 16, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTextContainer: {
    flex: 1,
    marginHorizontal: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6b6161ff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#4e4e4eff',
  },
  placeholder: {
    width: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#9B6FB9',
    fontWeight: '500',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  section: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    ...Platform.select({
      ios: {
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
      },
    }),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A4A4A',
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A4A4A',
    marginBottom: 8,
    marginLeft: 4,
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  toggleContainerLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  toggleTextContainer: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A4A4A',
    marginBottom: 2,
  },
  toggleDescription: {
    fontSize: 13,
    color: '#6B6B6B',
  },
  toggleButton: {
    width: 52,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E0E0E0',
    padding: 4,
    justifyContent: 'center',
  },
  toggleButtonActive: {
    backgroundColor: '#9B6FB9',
  },
  toggleDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 1,
    alignSelf: 'flex-start',
  },
  toggleDotActive: {
    alignSelf: 'flex-end',
  },
  selectorContainer: {
    marginBottom: 8,
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#4A4A4A',
    marginBottom: 12,
    marginLeft: 4,
  },
  languageScroll: {
    flexGrow: 0,
  },
  languageScrollContent: {
    gap: 10,
    paddingRight: 10,
  },
  languageChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  languageChipActive: {
    backgroundColor: '#9B6FB9',
    borderColor: '#9B6FB9',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  languageText: {
    fontSize: 14,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  languageTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  readOnlyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 8,
  },
  readOnlyText: {
    fontSize: 16,
    color: '#4A4A4A',
    fontWeight: '500',
  },
  readOnlyHint: {
    fontSize: 12,
    color: '#9B6FB9',
    fontStyle: 'italic',
  },
  saveButtonContainer: {
    marginTop: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButton: {
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});

export default SettingsScreen;
