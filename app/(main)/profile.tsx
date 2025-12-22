import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/contexts/AuthContext';
import { useUserStats } from '@/hooks/useUserStats';
import { getProfileMenuItems } from '@/services/api/profileService';
import { ProfileMenuItemData } from '@/services/mockData/profiles';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logOut } = useAuth();
  const { stats, loading: statsLoading } = useUserStats();
  const [menuItems, setMenuItems] = useState<ProfileMenuItemData[]>([]);
  const [menuLoading, setMenuLoading] = useState(true);

  // Extract display name from email if name is not provided
  const getDisplayName = () => {
    if (user?.name) return user.name;
    if (user?.email) {
      const emailName = user.email.split('@')[0];
      return emailName
        .split(/[._-]/)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
    }
    return 'User';
  };

  // Fetch menu items from service
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        setMenuLoading(true);
        const items = await getProfileMenuItems();
        setMenuItems(items);
      } catch (error) {
        console.error('Error fetching menu items:', error);
      } finally {
        setMenuLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            await logOut();
          },
        },
      ]
    );
  };

  // Map menu item actions to handlers
  const handleMenuAction = (action: string) => {
    switch (action) {
      case 'settings':
        router.push('/(main)/settings' as any);
        break;
      case 'preferences':
        Alert.alert('Coming Soon', 'Style Preferences');
        break;
      case 'saved':
        router.push('/(main)/saved' as any);
        break;
      case 'logout':
        handleLogout();
        break;
      default:
        break;
    }
  };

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
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          {/* Avatar with Gradient */}
          <LinearGradient
            colors={['#E8A5D8', '#C88FC8', '#9B6FB9']}
            style={styles.avatarGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Ionicons name="person" size={40} color="#FFFFFF" />
          </LinearGradient>

          {/* User Info */}
          <Text style={styles.userName}>{getDisplayName()}</Text>
          <Text style={styles.userEmail}>{user?.email || 'No email provided'}</Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              {statsLoading ? (
                <ActivityIndicator size="small" color="#9B6FB9" />
              ) : (
                <Text style={styles.statValue}>{stats?.posts || 0}</Text>
              )}
              <Text style={styles.statLabel}>Posts</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              {statsLoading ? (
                <ActivityIndicator size="small" color="#9B6FB9" />
              ) : (
                <Text style={styles.statValue}>{stats?.pins || 0}</Text>
              )}
              <Text style={styles.statLabel}>Pins</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              {statsLoading ? (
                <ActivityIndicator size="small" color="#9B6FB9" />
              ) : (
                <Text style={styles.statValue}>{stats?.points || 0}</Text>
              )}
              <Text style={styles.statLabel}>Points</Text>
            </View>
          </View>
        </View>

        {/* Placeholder: Achievements & Badges */}
        {/* TODO: Add gamification - style points, badges, achievement showcase */}

        {/* Placeholder: Activity Timeline */}
        {/* TODO: Add recent activity feed - outfits tried, saved, shared */}

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuLoading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#9B6FB9" />
            </View>
          ) : (
            menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.menuItem}
                onPress={() => handleMenuAction(item.action)}
                activeOpacity={0.7}
              >
                <View style={styles.menuItemLeft}>
                  <View style={styles.menuIconCircle}>
                    <Ionicons
                      name={item.icon as any}
                      size={22}
                      color={item.isDestructive ? '#FF6B6B' : '#9B6FB9'}
                    />
                  </View>
                  <Text
                    style={[
                      styles.menuItemText,
                      item.isDestructive && styles.menuItemTextDestructive,
                    ]}
                  >
                    {item.title}
                  </Text>
                </View>
                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={item.isDestructive ? '#FF6B6B' : '#9B6FB9'}
                />
              </TouchableOpacity>
            ))
          )}
        </View>

        {/* Placeholder: Style Preferences */}
        {/* TODO: Add visual style preference selector (colors, patterns, occasions) */}

        {/* Placeholder: Social Features */}
        {/* TODO: Add following/followers, share profile, style inspiration board */}
      </ScrollView>

      {/* Bottom Navigation */}
      <BlurView intensity={100} tint="light" style={styles.bottomNav}>
        <View style={styles.navContent}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/home' as any)}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="home" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/explore' as any)}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/saved' as any)}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="heart" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Saved</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <View style={[styles.navIconCircle, styles.navIconCircleActive]}>
              <Ionicons name="person" size={22} color="#FFFFFF" />
            </View>
            <Text style={[styles.navText, styles.navTextActive]}>Profile</Text>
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: 0,
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  avatarGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: '#6B6B6B',
    marginBottom: 24,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A4A4A',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#6B6B6B',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E8E8E8',
  },
  menuContainer: {
    gap: 12,
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  menuIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5F0F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A4A4A',
  },
  menuItemTextDestructive: {
    color: '#FF6B6B',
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
