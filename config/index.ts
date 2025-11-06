import {
  GOOGLE_WEB_CLIENT_ID,
  MMKV_KEYCHAIN_ACCOUNT,
  MMKV_KEYCHAIN_SERVICE,
  MMKV_ENCRYPTION_KEY_LENGTH,
} from '@env';

// Central place for environment-specific configuration values.
// Values are sourced from the .env file via `react-native-dotenv`.

const requireEnv = (value: string | undefined, name: string) => {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
};

const parseEncryptionLength = (value: string | undefined, fallback: number) => {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const storageConfig = {
  mmkv: {
    id: 'app',
    keychainService: requireEnv(MMKV_KEYCHAIN_SERVICE, 'MMKV_KEYCHAIN_SERVICE'),
    keychainAccount: requireEnv(MMKV_KEYCHAIN_ACCOUNT, 'MMKV_KEYCHAIN_ACCOUNT'),
    encryptionKeyLength: parseEncryptionLength(MMKV_ENCRYPTION_KEY_LENGTH, 16),
  },
};
