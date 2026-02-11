'use client';

import { useEffect } from 'react';
import { signInAnonymously } from 'firebase/auth';
import { useAuth, useUser } from '@/firebase';

/**
 * Ensures the user is at least signed in anonymously to allow Firestore reads
 * defined by security rules.
 */
export function AuthInitializer({ children }: { children: React.ReactNode }) {
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  useEffect(() => {
    if (!isUserLoading && !user) {
      signInAnonymously(auth).catch((error) => {
        // Silently fail or handle initialization errors if necessary
        // In a prototype, we just want to ensure we try to get a session
      });
    }
  }, [auth, user, isUserLoading]);

  return <>{children}</>;
}
