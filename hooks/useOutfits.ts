/**
 * useOutfits Hook
 * Custom hook for fetching outfit data (explore or saved)
 * Manages loading and error states automatically
 */

import { useState, useEffect } from 'react';
import { getExploreOutfits, getSavedOutfits } from '@/services/api/outfitService';
import { Outfit, SavedOutfit } from '@/services/types';

type OutfitType = 'explore' | 'saved';

interface UseOutfitsReturn<T extends OutfitType> {
  outfits: (T extends 'saved' ? SavedOutfit : Outfit)[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Fetches and manages outfit data state
 * @param type Type of outfits to fetch ('explore' or 'saved')
 * @param category Optional category filter (for saved outfits)
 * @returns Object containing outfits data, loading state, error, and refetch function
 *
 * @example
 * // Fetch explore outfits
 * const { outfits, loading, error } = useOutfits('explore');
 *
 * @example
 * // Fetch saved outfits with filter
 * const { outfits, loading, error } = useOutfits('saved', 'casual');
 */
export const useOutfits = <T extends OutfitType>(
  type: T,
  category?: string
): UseOutfitsReturn<T> => {
  const [outfits, setOutfits] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchOutfits = async () => {
    try {
      setLoading(true);
      setError(null);

      let data;
      if (type === 'explore') {
        data = await getExploreOutfits();
      } else {
        data = await getSavedOutfits(category);
      }

      setOutfits(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch outfits'));
      console.error('Error fetching outfits:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutfits();
  }, [type, category]);

  return {
    outfits,
    loading,
    error,
    refetch: fetchOutfits,
  };
};
