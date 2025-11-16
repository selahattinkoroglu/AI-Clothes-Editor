import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthContextType } from './types';
import {
  UserData,
  saveUserData,
  getUserData,
  saveAuthToken,
  getAuthToken,
  clearUserData,
  getOnboardingCompleted,
  setOnboardingCompleted,
} from '@/utils/storage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFirstLaunch, setIsFirstLaunch] = useState(true);
  const [user, setUser] = useState<UserData | null>(null);

  // Check auth status on app launch
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setIsLoading(true);

      // Check if onboarding is completed
      const onboardingCompleted = await getOnboardingCompleted();
      setIsFirstLaunch(!onboardingCompleted);

      // Check if user is logged in
      const token = await getAuthToken();
      const userData = await getUserData();

      if (token && userData) {
        setIsAuthenticated(true);
        setUser(userData);
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);

      // Mock user creation
      const newUser: UserData = {
        email,
        password, // In production, NEVER store plain passwords!
        createdAt: new Date().toISOString(),
      };

      // Generate mock token
      const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36)}`;

      // Save to storage
      await saveUserData(newUser);
      await saveAuthToken(mockToken);

      // Update state
      setUser(newUser);
      setIsAuthenticated(true);

      console.log('User signed up successfully:', email);
    } catch (error) {
      console.error('Sign up error:', error);
      throw new Error('Failed to create account. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const logIn = async (email: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);

      // Get existing user data
      const existingUser = await getUserData();

      // Mock authentication check
      if (!existingUser) {
        throw new Error('No account found. Please sign up first.');
      }

      if (existingUser.email !== email || existingUser.password !== password) {
        throw new Error('Invalid email or password.');
      }

      // Generate mock token
      const mockToken = `mock_token_${Date.now()}_${Math.random().toString(36)}`;
      await saveAuthToken(mockToken);

      // Update state
      setUser(existingUser);
      setIsAuthenticated(true);

      console.log('User logged in successfully:', email);
    } catch (error) {
      console.error('Log in error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logOut = async (): Promise<void> => {
    try {
      setIsLoading(true);

      // Clear user data and token
      await clearUserData();

      // Update state
      setIsAuthenticated(false);
      setUser(null);

      console.log('User logged out successfully');
    } catch (error) {
      console.error('Log out error:', error);
      throw new Error('Failed to log out. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const completeOnboarding = async (): Promise<void> => {
    try {
      await setOnboardingCompleted(true);
      setIsFirstLaunch(false);
      console.log('Onboarding completed');
    } catch (error) {
      console.error('Error completing onboarding:', error);
      throw new Error('Failed to complete onboarding.');
    }
  };

  const value: AuthContextType = {
    isAuthenticated,
    isLoading,
    isFirstLaunch,
    user,
    signUp,
    logIn,
    logOut,
    completeOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to use Auth context
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
