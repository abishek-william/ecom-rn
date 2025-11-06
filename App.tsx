import { enableScreens } from 'react-native-screens';
enableScreens()

import React, { useEffect, useState } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppNavigator from '@/navigation/AppNavigator';
import { mmkvEncryptionReady } from '@/shared/services/storage/mmkv';
import { Box } from '@/shared/ui/layout';
import { Spinner } from '@/shared/ui/primitives/Spinner';
import { theme } from '@/theme';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    mmkvEncryptionReady
      .catch((error) => {
        if (__DEV__) {
          console.warn('Secure storage initialization failed, continuing without encryption.', error);
        }
      })
      .finally(() => {
        if (isMounted) {
          setStorageReady(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!storageReady) {
    // Normally a splash screen would be shown here, for now i am keeping it simple
    return (
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <Box style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.background }}>
          <Spinner />
        </Box>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppNavigator />
    </SafeAreaProvider>
  );
}

export default App;
