/**
 * Profile Service
 * Handles user profile data fetching
 *
 * IMPORTANT: All functions return Promises to simulate real API behavior.
 * When integrating with a real backend, simply replace the mock data
 * with actual fetch/axios calls without changing component logic.
 */

import { mockDelay } from '../utils/mockDelay';
import { UserStats, UserSettings, ApiResponse } from '../types';
import { MOCK_USER_STATS, MOCK_USER_SETTINGS, MOCK_PROFILE_MENU_ITEMS, ProfileMenuItemData } from '../mockData/profiles';

/**
 * Fetches user statistics (posts, pins, points)
 * @returns Promise<UserStats> User statistics object
 *
 * @example
 * const stats = await getUserStats();
 * console.log(stats.posts); // 34
 */
export const getUserStats = async (): Promise<UserStats> => {
  await mockDelay(150, 300); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/user/stats');
  // return response.json();

  return MOCK_USER_STATS;
};

/**
 * Fetches profile menu items configuration
 * @returns Promise<ProfileMenuItemData[]> Array of menu items
 *
 * @example
 * const menuItems = await getProfileMenuItems();
 * console.log(menuItems[0].title); // "Account Settings"
 */
export const getProfileMenuItems = async (): Promise<ProfileMenuItemData[]> => {
  await mockDelay(100, 200); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/user/menu-items');
  // return response.json();

  return MOCK_PROFILE_MENU_ITEMS;
};

/**
 * Updates user statistics (for future use)
 * @param stats Partial user stats to update
 * @returns Promise<ApiResponse<UserStats>>
 *
 * @example
 * await updateUserStats({ posts: 35 });
 */
export const updateUserStats = async (stats: Partial<UserStats>): Promise<ApiResponse<UserStats>> => {
  await mockDelay(200, 400); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/user/stats', {
  //   method: 'PATCH',
  //   body: JSON.stringify(stats),
  // });
  // return response.json();

  return {
    data: { ...MOCK_USER_STATS, ...stats },
    success: true,
    message: 'Stats updated successfully',
  };
};

/**
 * Fetches user settings
 * @returns Promise<UserSettings> User settings object
 *
 * @example
 * const settings = await getUserSettings();
 * console.log(settings.displayName); // "Selahattin"
 */
export const getUserSettings = async (): Promise<UserSettings> => {
  await mockDelay(150, 300); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/user/settings');
  // return response.json();

  return MOCK_USER_SETTINGS;
};

/**
 * Updates user settings
 * @param settings Partial user settings to update
 * @returns Promise<ApiResponse<UserSettings>>
 *
 * @example
 * const result = await updateUserSettings({ displayName: 'New Name' });
 */
export const updateUserSettings = async (settings: Partial<UserSettings>): Promise<ApiResponse<UserSettings>> => {
  await mockDelay(300, 500); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/user/settings', {
  //   method: 'PATCH',
  //   body: JSON.stringify(settings),
  // });
  // return response.json();

  return {
    data: { ...MOCK_USER_SETTINGS, ...settings },
    success: true,
    message: 'Settings updated successfully',
  };
};
