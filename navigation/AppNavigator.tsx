import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

import { SignInScreen } from '@/features/auth';
import { Box } from '@/shared/ui/layout';
import { useStore } from '@/store/createStore';
import type { RootState } from '@/store/createStore';
import { theme } from '@/theme';

export type RootStackParamList = {
  SignIn: undefined;
  Products: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

enableScreens();

function RootStacks() {
  const session = useStore((state: RootState) => state.session);
  const hydrated = useStore((state: RootState) => state.hasHydrated);

  if (!hydrated) {
    return (
      <Box style={styles.loaderContainer}>
        <ActivityIndicator color={theme.colors.primary} />
      </Box>
    );
  }

  return (
    <Stack.Navigator>
      {!session ? (
        <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
      ) : (
        <Stack.Screen
          name="Products"
          component={SignInScreen}
          options={{ title: 'Products (coming next)' }}
        />
      )}
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const init = useStore((state: RootState) => state.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <NavigationContainer>
      <RootStacks />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
});
