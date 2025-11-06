import { GoogleErrors, configureGoogle, googleSignIn, googleSignOut } from '@/features/auth/lib/google';
import type { SliceCreator, AuthSlice } from '@/store/createStore';
import type { UserProfile } from '@/store/types';

type GoogleUserPayload = {
  id: string;
  name?: string | null;
  email?: string | null;
  photo?: string | null;
} | null | undefined;

const mapGoogleUserToProfile = (user: GoogleUserPayload): UserProfile | null => {
  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name ?? undefined,
    email: user.email ?? undefined,
    photo: user.photo ?? undefined,
  };
};

export const createAuthSlice: SliceCreator<AuthSlice> = (set, _get, _api) => ({
  session: null,
  loading: false,
  error: null,
  hasHydrated: false,

  setHasHydrated: (value: boolean) => set({ hasHydrated: value }),

  init: () => {
    try {
      configureGoogle();
    } catch (error) {
      set({ error: 'Failed to configure Google Sign-In' });
    }
  },

  signIn: async () => {
    set({ loading: true, error: null });
    try {
      const { idToken, accessToken, user } = await googleSignIn();
      set({
        session: {
          idToken: idToken ?? null,
          accessToken: accessToken ?? null,
          user: mapGoogleUserToProfile(user),
        },
        error: null,
      });
    } catch (error: any) {
      console.error('Google Sign-In error:', error);
      let message = 'Sign-in failed';
      if (error?.code === GoogleErrors.SIGN_IN_CANCELLED) {
        message = 'Sign-in cancelled';
      } else if (error?.code === GoogleErrors.IN_PROGRESS) {
        message = 'Sign-in already in progress';
      } else if (error?.code === GoogleErrors.PLAY_SERVICES_NOT_AVAILABLE) {
        message = 'Play Services not available';
      }

      set({ error: message });
    } finally {
      set({ loading: false });
    }
  },

  signOut: async () => {
    try {
      set({ loading: true });
      await googleSignOut();
      set({ session: null, error: null });
    } catch (_error) {
      set({ error: 'Sign-out failed' });
    } finally {
      set({ loading: false });
    }
  },
});
