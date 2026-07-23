import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language } from '../types/learning';
import { LANGUAGES, getDefaultLanguage, getLanguageById } from '../data/languages';

interface LanguageState {
  selectedLanguageId: string;
  hasSelectedLanguage: boolean;
  justSignedUp: boolean;
  setSelectedLanguageId: (id: string) => void;
  setJustSignedUp: (val: boolean) => void;
  getSelectedLanguage: () => Language;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      selectedLanguageId: 'spanish',
      hasSelectedLanguage: false,
      justSignedUp: false,
      setSelectedLanguageId: (id: string) => {
        set({ selectedLanguageId: id, hasSelectedLanguage: true });
      },
      setJustSignedUp: (val: boolean) => {
        set({ justSignedUp: val });
      },
      getSelectedLanguage: () => {
        const id = get().selectedLanguageId;
        return getLanguageById(id) || getDefaultLanguage();
      },
    }),
    {
      name: 'lingua-language-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

