// Language support. To add a language:
//   1. copy src/i18n/en.ts to src/i18n/<code>.ts and translate the text
//   2. add it to LANGUAGES below
// It then shows up in the in-app language picker.
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { en, type Strings } from './en';
import { tl } from './tl';

export type { Strings };

export const LANGUAGES: { code: string; name: string; strings: Strings }[] = [
  { code: 'en', name: 'English', strings: en },
  { code: 'tl', name: 'Taglish', strings: tl },
];

const DEFAULT = 'en';
const KEY = 'ambagan:language';

interface LanguageCtx {
  ready: boolean;
  code: string;
  t: Strings;
  setLanguage: (code: string) => void;
}

const Ctx = createContext<LanguageCtx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [code, setCode] = useState(DEFAULT);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => { if (saved && LANGUAGES.some((l) => l.code === saved)) setCode(saved); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const setLanguage = (c: string) => {
    setCode(c);
    AsyncStorage.setItem(KEY, c).catch(() => {});
  };

  const t = (LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0]).strings;
  return <Ctx.Provider value={{ ready, code, t, setLanguage }}>{children}</Ctx.Provider>;
}

export function useLanguage(): LanguageCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useLanguage must be used inside LanguageProvider');
  return c;
}

export const useT = () => useLanguage().t;
