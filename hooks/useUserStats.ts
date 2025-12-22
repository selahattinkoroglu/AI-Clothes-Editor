/**
 * useUserStats Hook
 * Custom hook for fetching user statistics
 * Manages loading and error states automatically
 */

import { useState, useEffect } from 'react';
import { getUserStats } from '@/services/api/profileService';
import { UserStats } from '@/services/types';

interface UseUserStatsReturn {
  stats: UserStats | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Fetches and manages user statistics state
 * @returns Object containing stats data, loading state, error, and refetch function
 *
 * @example
 * const { stats, loading, error, refetch } = useUserStats();
 *
 * if (loading) return <ActivityIndicator />;
 * if (error) return <Text>Error: {error.message}</Text>;
 * return <Text>{stats?.posts} posts</Text>;
 */
export const useUserStats = (): UseUserStatsReturn => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUserStats();
      setStats(data);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch user stats'));
      console.error('Error fetching user stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return {
    stats,
    loading,
    error,
    refetch: fetchStats,
  };
};
