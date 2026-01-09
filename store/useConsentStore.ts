/**
 * Zustand store for managing consent state
 */

import { create } from 'zustand';
import { Categories, ConsentAction, ConsentResult } from '../services/efilliService';

export interface ConsentState {
  // State
  consentData: Categories | null;
  consentAction: ConsentAction | null;
  eflUuid: string | null;
  isLoading: boolean;
  isInitialized: boolean;
  error: string | null;

  // Actions
  setConsent: (result: ConsentResult) => void;
  setConsentsData: (data: Categories) => void;
  clearConsent: () => void;
  setLoading: (loading: boolean) => void;
  setInitialized: (initialized: boolean) => void;
  setError: (error: string | null) => void;
  setEflUuid: (uuid: string | null) => void;
  reset: () => void;
}

const initialState = {
  consentData: null,
  consentAction: null,
  eflUuid: null,
  isLoading: false,
  isInitialized: false,
  error: null,
};

export const useConsentStore = create<ConsentState>((set) => ({
  ...initialState,

  setConsent: (result: ConsentResult) => {
    set({
      consentData: result.data,
      consentAction: result.action,
      error: null,
    });
  },

  setConsentsData: (data: Categories) => {
    set({
      consentData: data,
      error: null,
    });
  },

  clearConsent: () => {
    set({
      consentData: null,
      consentAction: null,
      eflUuid: null,
      error: null,
    });
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  setInitialized: (initialized: boolean) => {
    set({ isInitialized: initialized });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  setEflUuid: (uuid: string | null) => {
    set({ eflUuid: uuid });
  },

  reset: () => {
    set(initialState);
  },
}));
