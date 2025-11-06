import * as Keychain from 'react-native-keychain';

type CryptoLike = {
  getRandomValues: (array: Uint8Array) => Uint8Array;
};

export type SecureKeyConfig = {
  service: string;
  account: string;
  keyLength?: number;
};

const DEFAULT_KEY_LENGTH = 16;
const KEY_CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const generateRandomKey = (length: number) => {
  const charsetLength = KEY_CHARSET.length;
  const maybeCrypto = (globalThis as typeof globalThis & { crypto?: CryptoLike }).crypto;

  if (maybeCrypto?.getRandomValues) {
    const buffer = new Uint8Array(length);
    maybeCrypto.getRandomValues(buffer);

    return Array.from(buffer, (value) => KEY_CHARSET[value % charsetLength]).join('');
  }

  if (__DEV__) {
    console.warn('Falling back to Math.random() for key generation. Consider adding a crypto-safe RNG.');
  }

  let key = '';

  for (let index = 0; index < length; index += 1) {
    const randomIndex = Math.floor(Math.random() * charsetLength);
    key += KEY_CHARSET[randomIndex];
  }

  return key;
};

export async function getOrCreateSecureKey({
  service,
  account,
  keyLength,
}: SecureKeyConfig): Promise<string> {
  try {
    const credentials = await Keychain.getGenericPassword({ service });

    if (credentials && 'password' in credentials && credentials.password) {
      return credentials.password;
    }

    const resolvedLength = Math.max(1, Math.min(keyLength ?? DEFAULT_KEY_LENGTH, DEFAULT_KEY_LENGTH));
    const generatedKey = generateRandomKey(resolvedLength);

    await Keychain.setGenericPassword(account, generatedKey, {
      service,
      accessible: Keychain.ACCESSIBLE.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY,
    });

    return generatedKey;
  } catch (error) {
    throw new Error(`Failed to access secure storage: ${String(error)}`);
  }
}
