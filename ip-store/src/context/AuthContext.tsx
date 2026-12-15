import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { authService } from '@/services/api/authService';
import { ApiError, type Session, type User } from '@/types';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  status: 'loading' | 'authenticated' | 'anonymous';
  signInWithGoogle: (referralCode?: string) => Promise<void>;
  signInWithEmail: (input: { name?: string; email: string; referralCode?: string }) => Promise<void>;
  completeProfile: (input: { mobile: string; gstin?: string; termsAccepted: boolean }) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'anonymous'>('loading');

  useEffect(() => {
    let cancelled = false;
    authService
      .getSession()
      .then((next) => {
        if (cancelled) return;
        setSession(next);
        setStatus(next ? 'authenticated' : 'anonymous');
      })
      .catch(() => {
        if (!cancelled) setStatus('anonymous');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const signInWithGoogle = useCallback(async (referralCode?: string) => {
    const next = await authService.signInWithGoogle(referralCode);
    setSession(next);
    setStatus('authenticated');
  }, []);

  const signInWithEmail = useCallback(async (input: { name?: string; email: string; referralCode?: string }) => {
    const next = await authService.signInWithEmail(input);
    setSession(next);
    setStatus('authenticated');
  }, []);

  const completeProfile = useCallback(
    async (input: { mobile: string; gstin?: string; termsAccepted: boolean }) => {
      const next = await authService.completeProfile(input);
      setSession(next);
    },
    [],
  );

  const signOut = useCallback(async () => {
    try {
      await authService.signOut();
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
    }
    setSession(null);
    setStatus('anonymous');
  }, []);

  const value = useMemo(
    () => ({ user: session?.user ?? null, session, status, signInWithGoogle, signInWithEmail, completeProfile, signOut }),
    [session, status, signInWithGoogle, signInWithEmail, completeProfile, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
  return context;
}
