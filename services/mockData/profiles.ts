/**
 * Mock Profile Data
 * Centralized user profile data for Profile screen
 */

import { UserStats } from '../types';

// ==================== USER STATS ====================

export const MOCK_USER_STATS: UserStats = {
  posts: 34,
  pins: 48,
  points: 156,
};

// ==================== PROFILE MENU ITEMS ====================

export interface ProfileMenuItemData {
  icon: string;
  title: string;
  isDestructive?: boolean;
  action: 'settings' | 'preferences' | 'saved' | 'logout';
}

export const MOCK_PROFILE_MENU_ITEMS: ProfileMenuItemData[] = [
  {
    icon: 'settings-outline',
    title: 'Account Settings',
    action: 'settings',
  },
  {
    icon: 'color-palette-outline',
    title: 'Style Preferences',
    action: 'preferences',
  },
  {
    icon: 'heart-outline',
    title: 'My Saved Outfits',
    action: 'saved',
  },
  {
    icon: 'log-out-outline',
    title: 'Log Out',
    action: 'logout',
    isDestructive: true,
  },
];
