/**
 * Mock Delay Utility
 * Simulates network latency for mock API calls
 * This makes the mock API behave more like a real backend
 */

/**
 * Simulates a network delay with a random duration
 * @param min Minimum delay in milliseconds (default: 100ms)
 * @param max Maximum delay in milliseconds (default: 300ms)
 * @returns Promise that resolves after the delay
 */
export const mockDelay = (min: number = 100, max: number = 300): Promise<void> => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

/**
 * Fixed delay for predictable testing
 * @param ms Delay in milliseconds
 * @returns Promise that resolves after the delay
 */
export const fixedDelay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Simulates a network error with a given probability
 * @param probability Probability of error (0 to 1, default: 0.1 = 10%)
 * @throws Error if random check fails
 */
export const simulateNetworkError = (probability: number = 0.1): void => {
  if (Math.random() < probability) {
    throw new Error('Network request failed (simulated error)');
  }
};
