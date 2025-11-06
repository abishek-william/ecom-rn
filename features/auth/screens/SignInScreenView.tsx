import React from 'react';
import { StyleSheet } from 'react-native';

import { AuthCard } from '@/features/auth/components/AuthCard';
import { Screen } from '@/shared/ui/layout';

export type SignInScreenViewProps = {
  loading: boolean;
  error?: string | null;
  onSignIn: () => void;
};

export default function SignInScreenView({ loading, error, onSignIn }: SignInScreenViewProps) {
  return (
    <Screen centerContent contentStyle={styles.content}>
      <AuthCard onSignIn={onSignIn} loading={loading} error={error} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
  },
});
