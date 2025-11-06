import { createMMKV, type MMKV } from 'react-native-mmkv';

import { storageConfig } from '@/config';
import { getOrCreateSecureKey } from '@/shared/services/security/keychain';

let mmkvInstance: MMKV | null = null;
let mmkvPromise: Promise<MMKV> | null = null;

const initializeMMKV = async (): Promise<MMKV> => {
  try {
    const encryptionKey = await getOrCreateSecureKey({
      service: storageConfig.mmkv.keychainService,
      account: storageConfig.mmkv.keychainAccount,
      keyLength: storageConfig.mmkv.encryptionKeyLength,
    });

    mmkvInstance = createMMKV({
      id: storageConfig.mmkv.id,
      encryptionKey,
    });
  } catch (error) {
    if (__DEV__) {
      console.warn('Failed to obtain MMKV encryption key, falling back to unencrypted storage.', error);
    }

    mmkvInstance = createMMKV({
      id: storageConfig.mmkv.id,
    });
  }

  return mmkvInstance;
};

const getMMKVInstance = (): Promise<MMKV> => {
  if (mmkvInstance) {
    return Promise.resolve(mmkvInstance);
  }

  if (!mmkvPromise) {
    mmkvPromise = initializeMMKV();
  }

  return mmkvPromise;
};

export const mmkvEncryptionReady = getMMKVInstance();

export const mmkvStorage = {
  setItem: async (name: string, value: string) => {
    const instance = await getMMKVInstance();
    instance.set(name, value);
  },
  getItem: async (name: string) => {
    const instance = await getMMKVInstance();
    return instance.getString(name) ?? null;
  },
  removeItem: async (name: string) => {
    const instance = await getMMKVInstance();
    instance.remove(name);
  },
};
