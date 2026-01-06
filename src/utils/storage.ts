import { encryptAES256, decryptAES256 } from './crypto';

// Session Storage
export const session = {
  get: (key: string) => {
    if (typeof window === "undefined") return null;
    const encrypted = sessionStorage.getItem(key);
    if (!encrypted) return null;
    try {
      return decryptAES256(encrypted);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string) => {
    if (typeof window === "undefined") return;
    const encrypted = encryptAES256(value);
    sessionStorage.setItem(key, encrypted);
  },
  remove: (key: string) => {
    if (typeof window === "undefined") return;
    sessionStorage.removeItem(key);
  },
};

// Local Storage
export const local = {
  get: (key: string) => {
    if (typeof window === "undefined") return null;
    const encrypted = localStorage.getItem(key);
    if (!encrypted) return null;
    try {
      return decryptAES256(encrypted);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string) => {
    if (typeof window === "undefined") return;
    const encrypted = encryptAES256(value);
    localStorage.setItem(key, encrypted);
  },
  remove: (key: string) => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(key);
  },
};

// Cookie
export const cookie = {
  get: (name: string) => {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
    if (!match) return null;
    try {
      return decryptAES256(decodeURIComponent(match[2]));
    } catch {
      return null;
    }
  },
  set: (name: string, value: string, days = 7) => {
    if (typeof document === "undefined") return;
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
  },
  remove: (name: string) => {
    if (typeof document === "undefined") return;
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
  },
};
