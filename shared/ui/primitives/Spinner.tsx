import React from 'react';
import { ActivityIndicator, ActivityIndicatorProps } from 'react-native';

import { theme } from '@/theme';

type SpinnerProps = ActivityIndicatorProps;

export function Spinner({ color = theme.colors.primary, ...rest }: SpinnerProps) {
  return <ActivityIndicator color={color} {...rest} />;
}
