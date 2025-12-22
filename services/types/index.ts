/**
 * Data Type Definitions for Mock API
 * This file contains all TypeScript interfaces for the application data entities
 */

// ==================== USER TYPES ====================

export interface UserStats {
  posts: number;
  pins: number;
  points: number;
}

export interface UserSettings {
  displayName: string;
  email: string;
  bio: string;
  allowPushNotifications: boolean;
  isPublicProfile: boolean;
  language: string;
}

export interface ProfileMenuItem {
  icon: string;
  title: string;
  onPress: () => void;
  isDestructive?: boolean;
}

// ==================== OUTFIT TYPES ====================

export interface Outfit {
  id: number;
  rating: number;
  userImage: string;
  userName: string;
  outfitName: string;
  likes: string;
}

export interface SavedOutfit extends Outfit {
  savedDaysAgo: string;
  savedDate: Date;
}

// ==================== FILTER TYPES ====================

export interface OutfitFilter {
  id: string;
  label: string;
  count: number;
}

// ==================== API RESPONSE TYPES ====================

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
