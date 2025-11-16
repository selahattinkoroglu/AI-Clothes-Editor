import { UserData } from '@/utils/storage';

export interface AuthContextType {
  // Auth state
  isAuthenticated: boolean;
  isLoading: boolean;
  isFirstLaunch: boolean;
  user: UserData | null;

  // Auth actions
  signUp: (email: string, password: string) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => Promise<void>;
  completeOnboarding: () => Promise<void>;
}
