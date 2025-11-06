import React, { useCallback } from 'react';

import { useStore } from '@/store/createStore';

import SignInScreenView from '@/features/auth/screens/SignInScreenView';

export default function SignInScreen() {
  const signIn = useStore((state) => state.signIn);
  const loading = useStore((state) => state.loading);
  const error = useStore((state) => state.error);

  const handleSignIn = useCallback(() => {
    signIn().catch(() => {
      // Errors surface via store state; no-op to avoid unhandled promise rejections.
    });
  }, [signIn]);

  return (
    <SignInScreenView onSignIn={handleSignIn} loading={loading} error={error} />
  );
}
