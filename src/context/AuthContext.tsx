import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { 
  UserProfileData, 
  loginWithGoogle, 
  loginWithEmail, 
  registerWithEmail, 
  logoutUser, 
  syncUserProfile 
} from '../firebase/authService';

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfileData | null;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'register';
  openAuthModal: (mode?: 'signin' | 'register') => void;
  closeAuthModal: () => void;
  loginGoogle: () => Promise<void>;
  loginEmail: (email: string, pass: string) => Promise<void>;
  registerEmail: (email: string, pass: string, name: string, role?: 'founder' | 'manager' | 'operator' | 'client', org?: string) => Promise<void>;
  logout: () => Promise<void>;
  setDemoPersona: (persona: 'founder' | 'manager' | 'operator') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'register'>('signin');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        const profile = await syncUserProfile(user);
        setUserProfile(profile);
      } else {
        // Default guest / demo founder profile for immediate exploration
        setUserProfile({
          userId: 'guest-founder',
          email: 'saurav.suman.adtu@gmail.com',
          displayName: 'Infinotel Executive',
          role: 'founder',
          organization: 'Infinotel Private Limited (India & Nepal Operations)'
        });
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const openAuthModal = (mode: 'signin' | 'register' = 'signin') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const loginGoogle = async () => {
    const { user, profile } = await loginWithGoogle();
    setCurrentUser(user);
    setUserProfile(profile);
    setIsAuthModalOpen(false);
  };

  const loginEmail = async (email: string, pass: string) => {
    const { user, profile } = await loginWithEmail(email, pass);
    setCurrentUser(user);
    setUserProfile(profile);
    setIsAuthModalOpen(false);
  };

  const registerEmail = async (
    email: string, 
    pass: string, 
    name: string, 
    role: 'founder' | 'manager' | 'operator' | 'client' = 'client', 
    org: string = 'Enterprise Node'
  ) => {
    const { user, profile } = await registerWithEmail(email, pass, name, role, org);
    setCurrentUser(user);
    setUserProfile(profile);
    setIsAuthModalOpen(false);
  };

  const logout = async () => {
    await logoutUser();
    setCurrentUser(null);
    setUserProfile(null);
  };

  const setDemoPersona = (persona: 'founder' | 'manager' | 'operator') => {
    if (persona === 'founder') {
      setUserProfile({
        userId: 'demo-founder',
        email: 'saurav.suman.adtu@gmail.com',
        displayName: 'Infinotel Executive',
        role: 'founder',
        organization: 'Infinotel Private Limited (India & Nepal Operations)'
      });
    } else if (persona === 'manager') {
      setUserProfile({
        userId: 'demo-manager',
        email: 'aarav.thapa@himalayabrew.com',
        displayName: 'Aarav Thapa',
        role: 'manager',
        organization: 'Himalayan Hospitality Group (Kathmandu)'
      });
    } else {
      setUserProfile({
        userId: 'demo-operator',
        email: 'pooja.d@metrokitchens.in',
        displayName: 'Pooja Deshmukh',
        role: 'operator',
        organization: 'Metro Cloud Kitchens (Delhi NCR)'
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        isLoading,
        isAuthModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        loginGoogle,
        loginEmail,
        registerEmail,
        logout,
        setDemoPersona
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

const defaultAuthContext: AuthContextType = {
  currentUser: null,
  userProfile: {
    userId: 'guest-founder',
    email: 'saurav.suman.adtu@gmail.com',
    displayName: 'Infinotel Executive',
    role: 'founder',
    organization: 'Infinotel Private Limited (India & Nepal Operations)'
  },
  isLoading: false,
  isAuthModalOpen: false,
  authModalMode: 'signin',
  openAuthModal: () => {},
  closeAuthModal: () => {},
  loginGoogle: async () => {},
  loginEmail: async () => {},
  registerEmail: async () => {},
  logout: async () => {},
  setDemoPersona: () => {}
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    return defaultAuthContext;
  }
  return context;
};
