/**
 * Mock Filter Data
 * Centralized filter data for outfit categorization
 */

import { OutfitFilter } from '../types';

// ==================== OUTFIT FILTERS ====================

export const MOCK_OUTFIT_FILTERS: OutfitFilter[] = [
  {
    id: 'all',
    label: 'All',
    count: 5,
  },
  {
    id: 'casual',
    label: 'Casual',
    count: 3,
  },
  {
    id: 'formal',
    label: 'Formal',
    count: 2,
  },
  {
    id: 'sport',
    label: 'Sport',
    count: 0,
  },
];
