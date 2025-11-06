import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';

type BoxProps = ViewProps & {
  direction?: 'row' | 'column';
  gap?: number;
};

export const Box = React.forwardRef<View, BoxProps>(
  ({ direction = 'column', gap, style, ...rest }, ref) => {
    return (
      <View
        ref={ref}
        style={[
          direction === 'row' ? styles.row : styles.column,
          gap !== undefined ? { gap } : null,
          style,
        ]}
        {...rest}
      />
    );
  }
);

Box.displayName = 'Box';

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  column: {
    flexDirection: 'column',
  },
});
