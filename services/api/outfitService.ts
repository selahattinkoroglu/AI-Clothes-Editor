/**
 * Outfit Service
 * Handles outfit data fetching and manipulation
 *
 * IMPORTANT: All functions return Promises to simulate real API behavior.
 * When integrating with a real backend, simply replace the mock data
 * with actual fetch/axios calls without changing component logic.
 */

import { mockDelay } from '../utils/mockDelay';
import { Outfit, SavedOutfit, ApiResponse } from '../types';
import { MOCK_EXPLORE_OUTFITS, MOCK_SAVED_OUTFITS } from '../mockData/outfits';

/**
 * Fetches outfits for the Explore screen
 * @returns Promise<Outfit[]> Array of explore outfits
 *
 * @example
 * const outfits = await getExploreOutfits();
 * console.log(outfits.length); // 4
 */
export const getExploreOutfits = async (): Promise<Outfit[]> => {
  await mockDelay(200, 400); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch('/api/outfits/explore');
  // return response.json();

  return MOCK_EXPLORE_OUTFITS;
};

/**
 * Fetches saved outfits for the Saved screen
 * @param category Optional category filter ('all', 'casual', 'formal', 'sport')
 * @returns Promise<SavedOutfit[]> Array of saved outfits
 *
 * @example
 * const savedOutfits = await getSavedOutfits('casual');
 */
export const getSavedOutfits = async (category?: string): Promise<SavedOutfit[]> => {
  await mockDelay(150, 300); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const url = category ? `/api/outfits/saved?category=${category}` : '/api/outfits/saved';
  // const response = await fetch(url);
  // return response.json();

  // Simple filtering logic for demonstration
  if (category && category !== 'all') {
    // In a real app, outfits would have a category field
    return MOCK_SAVED_OUTFITS; // Return all for now
  }

  return MOCK_SAVED_OUTFITS;
};

/**
 * Fetches a single outfit by ID
 * @param id Outfit ID
 * @returns Promise<Outfit | null> Outfit object or null if not found
 *
 * @example
 * const outfit = await getOutfitById(1);
 */
export const getOutfitById = async (id: number): Promise<Outfit | null> => {
  await mockDelay(100, 200); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch(`/api/outfits/${id}`);
  // return response.json();

  const outfit = [...MOCK_EXPLORE_OUTFITS, ...MOCK_SAVED_OUTFITS].find(o => o.id === id);
  return outfit || null;
};

/**
 * Toggles like status for an outfit
 * @param outfitId Outfit ID to like/unlike
 * @returns Promise<ApiResponse<boolean>> Success response
 *
 * @example
 * await toggleLikeOutfit(1);
 */
export const toggleLikeOutfit = async (outfitId: number): Promise<ApiResponse<boolean>> => {
  await mockDelay(100, 250); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch(`/api/outfits/${outfitId}/like`, {
  //   method: 'POST',
  // });
  // return response.json();

  return {
    data: true,
    success: true,
    message: 'Outfit like toggled successfully',
  };
};

/**
 * Saves an outfit to user's saved collection
 * @param outfitId Outfit ID to save
 * @returns Promise<ApiResponse<SavedOutfit>> Saved outfit response
 *
 * @example
 * await saveOutfit(1);
 */
export const saveOutfit = async (outfitId: number): Promise<ApiResponse<SavedOutfit>> => {
  await mockDelay(150, 300); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch(`/api/outfits/${outfitId}/save`, {
  //   method: 'POST',
  // });
  // return response.json();

  const outfit = MOCK_EXPLORE_OUTFITS.find(o => o.id === outfitId);

  if (!outfit) {
    throw new Error('Outfit not found');
  }

  const savedOutfit: SavedOutfit = {
    ...outfit,
    savedDaysAgo: 'Just now',
    savedDate: new Date(),
  };

  return {
    data: savedOutfit,
    success: true,
    message: 'Outfit saved successfully',
  };
};

/**
 * Deletes a saved outfit
 * @param outfitId Outfit ID to delete
 * @returns Promise<ApiResponse<boolean>> Success response
 *
 * @example
 * await deleteOutfit(1);
 */
export const deleteOutfit = async (outfitId: number): Promise<ApiResponse<boolean>> => {
  await mockDelay(100, 200); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch(`/api/outfits/${outfitId}`, {
  //   method: 'DELETE',
  // });
  // return response.json();

  return {
    data: true,
    success: true,
    message: 'Outfit deleted successfully',
  };
};

/**
 * Shares an outfit (placeholder for future implementation)
 * @param outfitId Outfit ID to share
 * @returns Promise<ApiResponse<string>> Share URL response
 *
 * @example
 * const result = await shareOutfit(1);
 * console.log(result.data); // "https://app.com/outfit/1"
 */
export const shareOutfit = async (outfitId: number): Promise<ApiResponse<string>> => {
  await mockDelay(100, 200); // Simulate network latency

  // TODO: Replace with real API call when backend is ready
  // const response = await fetch(`/api/outfits/${outfitId}/share`, {
  //   method: 'POST',
  // });
  // return response.json();

  return {
    data: `https://app.com/outfit/${outfitId}`,
    success: true,
    message: 'Share link generated',
  };
};
