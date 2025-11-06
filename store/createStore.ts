import { create } from 'zustand';
import type { StateCreator } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { createAuthSlice } from '@/features/auth/state/auth.slice';
import { mmkvStorage } from '@/shared/services/storage/mmkv';
import type { UserProfile } from '@/store/types';

export type Session = {
  idToken?: string | null;
  accessToken?: string | null;
  user?: UserProfile | null;
} | null;

export type AuthSlice = {
  session: Session;
  loading: boolean;
  error: string | null;
  hasHydrated: boolean;
  setHasHydrated: (value: boolean) => void;
  init: () => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};

// Root state is assembled from feature slices.
export type RootState = AuthSlice;

// Mutators applied to the store (persist injects its own identifier).
type StoreMutators = [['zustand/persist', unknown]];

export type SliceCreator<T> = StateCreator<RootState, StoreMutators, [], T>;

const createRootSlice: StateCreator<RootState, StoreMutators, [], RootState> = (
  set,
  get,
  api
) => ({
  ...createAuthSlice(set, get, api),
});

export const useStore = create<RootState>()(
  persist<RootState, [], [], Partial<RootState>>(createRootSlice, {
    name: 'app',
    storage: createJSONStorage(() => mmkvStorage),
    partialize: (state) => ({ session: state.session }),
    onRehydrateStorage: () => (state: RootState | undefined) => {
      if (state?.setHasHydrated) {
        state.setHasHydrated(true);
      }
    },
  })
);
