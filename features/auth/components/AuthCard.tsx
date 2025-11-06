import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { Box } from '@/shared/ui/layout';
import { Button } from '@/shared/ui/primitives/Button';
import { Text } from '@/shared/ui/primitives/Text';
import { theme } from '@/theme';

type Props = {
  onSignIn: () => void;
  loading?: boolean;
  error?: string | null;
};

const GOOGLE_LOGO = 'https://developers.google.com/identity/images/g-logo.png';

export function AuthCard({ onSignIn, loading, error }: Props) {
  return (
    <Box style={styles.container}>
      <Image source={{ uri: GOOGLE_LOGO }} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Welcome</Text>
      <Text style={styles.subtitle}>Sign in with your Google account to continue.</Text>
      <Button title="Continue with Google" onPress={onSignIn} loading={loading} />
      {Boolean(error) && <Text style={styles.error}>{error}</Text>}
    </Box>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing(3),
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing(2),
    borderRadius: theme.radii.lg,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 3,
  },
  logo: {
    width: theme.spacing(8),
    height: theme.spacing(8),
  },
  title: {
    ...theme.typography.heading,
  },
  subtitle: {
    ...theme.typography.subtitle,
    textAlign: 'center',
  },
  error: {
    color: theme.colors.danger,
    textAlign: 'center',
  },
});
