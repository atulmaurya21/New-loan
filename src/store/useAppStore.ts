import { create } from "zustand";
import { encryptAES256, decryptAES256 } from "../utils/crypto";

interface AppState {
  user: string | null;
  setUser: (user: string | null) => void;
  lang: string;
  setLang: (lang: string) => void;
}

const STORAGE_KEY = "app_store";

function saveToStorage(state: AppState) {
  if (typeof window === 'undefined') return;
  try {
    const encrypted = encryptAES256(JSON.stringify(state));
    localStorage.setItem(STORAGE_KEY, encrypted);
  } catch {}
}

function loadFromStorage(): Partial<AppState> {
  if (typeof window === 'undefined') return {};
  try {
    const encrypted = localStorage.getItem(STORAGE_KEY);
    if (!encrypted) return {};
    const decrypted = decryptAES256(encrypted);
    return JSON.parse(decrypted);
  } catch {
    return {};
  }
}

export const useAppStore = create<AppState>((set, get) => ({
  ...{
    user: null,
    lang: "en",
  },
  ...loadFromStorage(),
  setUser: (user) => {
    set({ user });
    saveToStorage({ ...get(), user });
  },
  setLang: (lang) => {
    set({ lang });
    saveToStorage({ ...get(), lang });
  },
}));
