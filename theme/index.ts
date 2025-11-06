const spacingUnit = 8;

export const theme = {
  colors: {
    background: '#f3f4f6',
    surface: '#ffffff',
    border: '#d0d5dd',
    textPrimary: '#1a1a1a',
    textSecondary: '#667085',
    primary: '#1a73e8',
    primaryForeground: '#ffffff',
    danger: '#d92d20',
  },
  spacing: (value: number) => value * spacingUnit,
  radii: {
    sm: 4,
    md: 8,
    lg: 12,
  },
  typography: {
    heading: {
      fontSize: 22,
      fontWeight: '600' as const,
      color: '#1a1a1a',
    },
    body: {
      fontSize: 16,
      color: '#1a1a1a',
    },
    subtitle: {
      fontSize: 16,
      color: '#667085',
    },
  },
};

export type Theme = typeof theme;
