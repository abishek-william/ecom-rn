import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';

import { theme } from '@/theme';

export function Text({ style, ...rest }: TextProps) {
  return <RNText {...rest} style={[styles.text, style]} />;
}

const styles = StyleSheet.create({
  text: {
    color: theme.colors.textPrimary,
  },
});
