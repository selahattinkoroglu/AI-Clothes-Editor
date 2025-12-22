/**
 * Mock Outfit Data
 * Centralized outfit data for Explore and Saved screens
 */

import { Outfit, SavedOutfit } from '../types';

// ==================== EXPLORE OUTFITS ====================

export const MOCK_EXPLORE_OUTFITS: Outfit[] = [
  {
    id: 1,
    rating: 9.4,
    userImage: 'https://via.placeholder.com/32',
    userName: 'Emma Wilson',
    outfitName: 'Casual Chic',
    likes: '5,450',
  },
  {
    id: 2,
    rating: 9.0,
    userImage: 'https://via.placeholder.com/32',
    userName: 'Alex Chen',
    outfitName: 'Business Casual',
    likes: '3,891',
  },
  {
    id: 3,
    rating: 8.8,
    userImage: 'https://via.placeholder.com/32',
    userName: 'Sofia Martinez',
    outfitName: 'Summer Vibes',
    likes: '4,200',
  },
  {
    id: 4,
    rating: 9.7,
    userImage: 'https://via.placeholder.com/32',
    userName: 'James Park',
    outfitName: 'Street Style',
    likes: '6,150',
  },
];

// ==================== SAVED OUTFITS ====================

export const MOCK_SAVED_OUTFITS: SavedOutfit[] = [
  {
    id: 1,
    rating: 9.6,
    savedDaysAgo: '2 days ago',
    savedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    userImage: 'https://via.placeholder.com/32',
    userName: 'Emma Wilson',
    outfitName: 'Casual Chic',
    likes: '5,450',
  },
  {
    id: 2,
    rating: 9.5,
    savedDaysAgo: '5 days ago',
    savedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    userImage: 'https://via.placeholder.com/32',
    userName: 'Alex Chen',
    outfitName: 'Business Casual',
    likes: '3,891',
  },
  {
    id: 3,
    rating: 8.8,
    savedDaysAgo: '1 week ago',
    savedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    userImage: 'https://via.placeholder.com/32',
    userName: 'Sofia Martinez',
    outfitName: 'Summer Vibes',
    likes: '4,200',
  },
  {
    id: 4,
    rating: 9.7,
    savedDaysAgo: '2 weeks ago',
    savedDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    userImage: 'https://via.placeholder.com/32',
    userName: 'James Park',
    outfitName: 'Street Style',
    likes: '6,150',
  },
];
