import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { theme } from '@/theme';

export type ScreenProps = {
  children: React.ReactNode;
  edges?: Edge[];
  backgroundColor?: string;
  contentStyle?: StyleProp<ViewStyle>;
  centerContent?: boolean;
  padded?: boolean;
};

export function Screen({
  children,
  edges = ['top', 'bottom'],
  backgroundColor = theme.colors.background,
  contentStyle,
  centerContent = false,
  padded = true,
}: ScreenProps) {
  return (
    <SafeAreaView edges={edges} style={[styles.safeArea, { backgroundColor }] }>
      <View
        style={[
          styles.content,
          padded ? styles.padded : null,
          centerContent ? styles.centerContent : null,
          contentStyle,
        ]}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  padded: {
    paddingHorizontal: theme.spacing(3),
  },
  centerContent: {
    justifyContent: 'center',
  },
});
