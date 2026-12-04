import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, googleAuthProvider } from '../lib/firebase';
import { OperationType, handleFirestoreError } from '../lib/firestore-helpers';
import { UserProfile, UserRole } from '../types/heritage';

const BOOTSTRAP_ADMIN_EMAIL = 'calvincharlotte513@gmail.com';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  role: UserRole | 'guest';
  authReady: boolean;
  isSuperAdmin: boolean;
  isEditorialStaff: boolean;
  isApprovedContributor: boolean;
  allUsers: UserProfile[];
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshUsers: () => Promise<void>;
  updateUserRole: (uid: string, role: UserRole) => Promise<void>;
  updateMyProfile: (displayName: string, villageAffiliation: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);

  const isBootstrappedAdmin =
    Boolean(user?.emailVerified) && user?.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL;

  const effectiveRole: UserRole | 'guest' = !user
    ? 'guest'
    : isBootstrappedAdmin
      ? 'super_admin'
      : profile?.role || 'member';

  const isSuperAdmin = effectiveRole === 'super_admin';
  const isEditorialStaff =
    effectiveRole === 'super_admin' ||
    effectiveRole === 'editor' ||
    effectiveRole === 'historian';
  const isApprovedContributor = isEditorialStaff || effectiveRole === 'contributor';

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser) {
        setProfile(null);
        setAllUsers([]);
        setAuthReady(true);
        return;
      }

      const profilePath = `user_profiles/${firebaseUser.uid}`;
      try {
        const ref = doc(db, 'user_profiles', firebaseUser.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setProfile(data);
        } else if (firebaseUser.emailVerified && firebaseUser.email) {
          const newProfile = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'Ogume Community Member',
            email: firebaseUser.email,
            role: 'member' as UserRole,
            villageAffiliation: 'Ogume',
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(ref, newProfile);
          setProfile({
            ...newProfile,
            role:
              firebaseUser.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL
                ? 'super_admin'
                : 'member',
          });
        }
      } catch (err) {
        console.warn('User profile sync note:', err);
        if (firebaseUser.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL) {
          setProfile({
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'Lead Administrator',
            email: firebaseUser.email,
            role: 'super_admin',
            villageAffiliation: 'Ogume',
          });
        }
      } finally {
        setAuthReady(true);
      }

      void profilePath;
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = async () => {
    await signInWithPopup(auth, googleAuthProvider);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  const refreshUsers = async () => {
    if (!isSuperAdmin) return;
    const path = 'user_profiles';
    try {
      const snap = await getDocs(collection(db, path));
      const rows: UserProfile[] = snap.docs.map((d) => d.data() as UserProfile);
      setAllUsers(rows);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  };

  useEffect(() => {
    if (authReady && isSuperAdmin) {
      const load = async () => {
        try {
          const snap = await getDocs(collection(db, 'user_profiles'));
          setAllUsers(snap.docs.map((d) => d.data() as UserProfile));
        } catch {
          // Non-blocking on initial boot
        }
      };
      void load();
    }
  }, [authReady, isSuperAdmin]);

  const updateUserRole = async (uid: string, role: UserRole) => {
    const path = `user_profiles/${uid}`;
    try {
      await updateDoc(doc(db, 'user_profiles', uid), {
        role,
        updatedAt: serverTimestamp(),
      });
      await refreshUsers();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const updateMyProfile = async (displayName: string, villageAffiliation: string) => {
    if (!user) return;
    const path = `user_profiles/${user.uid}`;
    try {
      await updateDoc(doc(db, 'user_profiles', user.uid), {
        displayName: displayName.trim().slice(0, 120),
        villageAffiliation: villageAffiliation.trim().slice(0, 80),
        updatedAt: serverTimestamp(),
      });
      setProfile((prev) =>
        prev ? { ...prev, displayName, villageAffiliation } : prev,
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        role: effectiveRole,
        authReady,
        isSuperAdmin,
        isEditorialStaff,
        isApprovedContributor,
        allUsers,
        signInWithGoogle,
        signOut,
        refreshUsers,
        updateUserRole,
        updateMyProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
