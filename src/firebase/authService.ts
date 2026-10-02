import { 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  updateProfile,
  User
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, googleProvider, db } from './config';

export interface UserProfileData {
  userId: string;
  email: string;
  displayName: string;
  role: 'founder' | 'manager' | 'operator' | 'client';
  organization: string;
  photoURL?: string;
  createdAt?: any;
  updatedAt?: any;
}

// Convert Firebase Auth error code into clean, professional UI messages
export function formatAuthError(error: any): string {
  const code = error?.code || '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid credentials. Please verify your email and password.';
    case 'auth/email-already-in-use':
      return 'An account is already registered with this email address.';
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.';
    case 'auth/invalid-email':
      return 'Please enter a valid business email address.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in popup closed before authorization completed.';
    case 'auth/operation-not-allowed':
      return 'Email/Password authentication provider is not enabled in Firebase Console. Please sign in with Google or switch to demo mode.';
    case 'auth/network-request-failed':
      return 'Network connection interrupted. Please check your internet connection.';
    default:
      return error?.message || 'Authentication encountered an unexpected issue. Please retry.';
  }
}

// Sync user document to Firestore securely
export async function syncUserProfile(user: User, role: 'founder' | 'manager' | 'operator' | 'client' = 'client', org: string = 'Infinotel Private Limited'): Promise<UserProfileData> {
  const userRef = doc(db, 'users', user.uid);
  try {
    const existingSnap = await getDoc(userRef);
    if (existingSnap.exists()) {
      return existingSnap.data() as UserProfileData;
    }

    const newProfile: UserProfileData = {
      userId: user.uid,
      email: user.email || '',
      displayName: user.displayName || user.email?.split('@')[0] || 'Enterprise Operator',
      role,
      organization: org,
      photoURL: user.photoURL || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await setDoc(userRef, newProfile);
    return newProfile;
  } catch (err) {
    console.warn('Could not sync Firestore profile (rules or network):', err);
    return {
      userId: user.uid,
      email: user.email || '',
      displayName: user.displayName || user.email?.split('@')[0] || 'Enterprise Operator',
      role,
      organization: org,
      photoURL: user.photoURL || undefined
    };
  }
}

export async function loginWithGoogle(): Promise<{ user: User; profile: UserProfileData }> {
  const result = await signInWithPopup(auth, googleProvider);
  const profile = await syncUserProfile(result.user, 'founder', 'Infinotel Private Limited');
  return { user: result.user, profile };
}

export async function loginWithEmail(email: string, pass: string): Promise<{ user: User; profile: UserProfileData }> {
  const result = await signInWithEmailAndPassword(auth, email, pass);
  const profile = await syncUserProfile(result.user);
  return { user: result.user, profile };
}

export async function registerWithEmail(
  email: string, 
  pass: string, 
  displayName: string, 
  role: 'founder' | 'manager' | 'operator' | 'client' = 'client',
  organization: string = 'Enterprise Node'
): Promise<{ user: User; profile: UserProfileData }> {
  const result = await createUserWithEmailAndPassword(auth, email, pass);
  
  if (displayName) {
    try {
      await updateProfile(result.user, { displayName });
    } catch {
      // Ignore non-blocking profile update error
    }
  }

  const profile = await syncUserProfile(result.user, role, organization);
  return { user: result.user, profile };
}

export async function logoutUser(): Promise<void> {
  await signOut(auth);
}
