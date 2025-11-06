import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

type GoogleUserInfo = {
  user?: {
    id: string;
    name?: string | null;
    email?: string | null;
    photo?: string | null;
  };
};

export function configureGoogle() {
  GoogleSignin.configure({
    offlineAccess: false,
    forceCodeForRefreshToken: true,
  });
}

export async function googleSignIn() {
  await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
  const userInfo = (await GoogleSignin.signIn()) as GoogleUserInfo;
  const tokens = await GoogleSignin.getTokens();

  return { user: userInfo.user ?? null, ...tokens };
}

export async function googleSignOut() {
  await GoogleSignin.signOut();
}

export const GoogleErrors = statusCodes;
