import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Language } from '../types/learning';
import { LANGUAGES, getDefaultLanguage, getLanguageById } from '../data/languages';

interface LanguageState {
  selectedLanguageId: string;
  setSelectedLanguageId: (id: string) => void;
  getSelectedLanguage: () => Language;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      selectedLanguageId: 'spanish',
      setSelectedLanguageId: (id: string) => {
        set({ selectedLanguageId: id });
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
