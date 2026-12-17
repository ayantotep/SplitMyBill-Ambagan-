// Language support. To add a language:
//   1. copy src/i18n/en.ts to src/i18n/<code>.ts and translate the text
//   2. add it to LANGUAGES below
// It then shows up in the in-app language picker.
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { en, type Strings } from './en';
import { de } from './de';
import { es } from './es';
import { fil } from './fil';
import { fr } from './fr';
import { hi } from './hi';
import { th } from './th';
import { id } from './id';
import { ja } from './ja';
import { ko } from './ko';
import { pt } from './pt';
import { tl } from './tl';
import { vi } from './vi';
import { zh } from './zh';

export type { Strings };

/** `name` is shown in the language itself; `english` is the English name, shown underneath. */
export const LANGUAGES: { code: string; name: string; english: string; strings: Strings }[] = [
  { code: 'en', name: 'English', english: 'English', strings: en },
  { code: 'tl', name: 'Taglish', english: 'English + Filipino', strings: tl },
  { code: 'fil', name: 'Filipino', english: 'Filipino (Tagalog)', strings: fil },
  { code: 'es', name: 'Español', english: 'Spanish', strings: es },
  { code: 'pt', name: 'Português', english: 'Portuguese', strings: pt },
  { code: 'fr', name: 'Français', english: 'French', strings: fr },
  { code: 'de', name: 'Deutsch', english: 'German', strings: de },
  { code: 'id', name: 'Bahasa Indonesia', english: 'Indonesian', strings: id },
  { code: 'vi', name: 'Tiếng Việt', english: 'Vietnamese', strings: vi },
  { code: 'th', name: 'ไทย', english: 'Thai', strings: th },
  { code: 'hi', name: 'हिन्दी', english: 'Hindi', strings: hi },
  { code: 'zh', name: '中文（简体）', english: 'Chinese (Simplified)', strings: zh },
  { code: 'ja', name: '日本語', english: 'Japanese', strings: ja },
  { code: 'ko', name: '한국어', english: 'Korean', strings: ko },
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
