/**
 * Filter Service
 * Handles outfit filter/category data
 *
 * IMPORTANT: All functions return Promises to simulate real API behavior.
 * When integrating with a real backend, simply replace the mock data
 * with actual fetch/axios calls without changing component logic.
 */

import { mockDelay } from '../utils/mockDelay';
import { OutfitFilter } from '../types';
import { MOCK_OUTFIT_FILTERS } from '../mockData/filters';

/**
 * Fetches outfit filter categories
 * @returns Promise<OutfitFilter[]> Array of filter options
 *
 * @example
 * const filters = await getOutfitFilters();
 * console.log(filters[0].label); // "All"
 * console.log(filters[0].count); // 5
 */
export const getOutfitFilters = async (): Promise<OutfitFilter[]> => {
  await mockDelay(100, 200); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/filters/outfits');
  // return response.json();

  return MOCK_OUTFIT_FILTERS;
};

/**
 * Fetches a single filter by ID
 * @param filterId Filter ID to fetch
 * @returns Promise<OutfitFilter | null> Filter object or null
 *
 * @example
 * const filter = await getFilterById('casual');
 */
export const getFilterById = async (filterId: string): Promise<OutfitFilter | null> => {
  await mockDelay(50, 150); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch(`/api/filters/${filterId}`);
  // return response.json();

  const filter = MOCK_OUTFIT_FILTERS.find(f => f.id === filterId);
  return filter || null;
};
