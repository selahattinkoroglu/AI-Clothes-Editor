/**
 * useFilters Hook
 * Custom hook for fetching outfit filter data
 * Manages loading and error states automatically
 */

import { useState, useEffect } from 'react';
import { getOutfitFilters } from '@/services/api/filterService';
import { OutfitFilter } from '@/services/types';

interface UseFiltersReturn {
  filters: OutfitFilter[] | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Fetches and manages outfit filter state
 * @returns Object containing filters data, loading state, error, and refetch function
 *
 * @example
 * const { filters, loading, error } = useFilters();
 *
 * if (loading) return <ActivityIndicator />;
 * return filters?.map(filter => (
 *   <FilterChip key={filter.id} label={`${filter.label} (${filter.count})`} />
 * ));
 */
export const useFilters = (): UseFiltersReturn => {
  const [filters, setFilters] = useState<OutfitFilter[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchFilters = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getOutfitFilters();
      setFilters(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch filters'));
      console.error('Error fetching filters:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilters();
  }, []);

  return {
    filters,
    loading,
    error,
    refetch: fetchFilters,
  };
};
