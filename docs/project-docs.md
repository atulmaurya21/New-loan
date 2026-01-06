# Project Documentation: QC-VKYC

_Last updated: 2025-07-04_

---

## Table of Contents
1. [API Interceptor](#api-interceptor)
2. [Zustand Store](#zustand-store)
3. [Storage Utilities (AES-256)](#storage-utilities)
4. [i18n Setup](#i18n-setup)
5. [Playwright Testing](#playwright-testing)
6. [Prettier Config](#prettier-config)
7. [Bundle Analyzer & Performance](#bundle-analyzer--performance)
8. [Logger Utility](#logger-utility)
9. [Remote Logging (Configurable)](#remote-logging-configurable)
10. [Project Review & Recommendations](#project-review--recommendations)

---

## 1. API Interceptor
- **File:** `src/services/apiInterceptor.ts`
- **Purpose:** Centralizes axios config, attaches tokens, handles errors globally.
- **Usage:** Import `api` from this file for all API calls.

## 2. Zustand Store
- **File:** `src/store/useAppStore.ts`
- **Features:**
  - Typed state for user and language.
  - State persisted to localStorage, encrypted with AES-256.
  - Safe for SSR/Next.js usage.
- **Usage:**
  ```ts
  import { useAppStore } from '@/store/useAppStore';
  const user = useAppStore((s) => s.user);
  ```

## 3. Storage Utilities
- **File:** `src/utils/storage.ts`
- **Features:**
  - Unified helpers for sessionStorage, localStorage, cookies.
  - All data encrypted at rest using AES-256 (see `src/utils/crypto.ts`).
- **Usage:**
  ```ts
  import { local, session, cookie } from '@/utils/storage';
  local.set('key', 'value');
  ```

## 4. i18n Setup
- **File:** `src/i18n/index.ts`
- **Purpose:** Centralizes translation resources (EN/HI). Ready for integration with i18n libraries.

## 5. Playwright Testing
- **Config:** `playwright.config.ts`
- **Tests:** `test/example.spec.ts`
- **Scripts:** See `package.json` (`test`, `test:ci`, etc.)
- **Usage:**
  - Run tests: `yarn playwright test`
  - Install browsers: `yarn playwright install`

## 6. Prettier Config
- **File:** `.prettierrc`
- **Purpose:** Enforces code style and formatting across the project.

## 7. Bundle Analyzer & Performance
- **Bundle Analyzer:** Integrated via `@next/bundle-analyzer` in `next.config.ts`.
- **Usage:** `ANALYZE=true yarn build`
- **Performance Tools:**
  - Lighthouse, Web Vitals, React Profiler, Playwright.
  - See `README.md` for more details.

## 8. Logger Utility
- **File:** `src/utils/logger.ts`
- **Features:**
  - Log levels: debug, info, warn, error
  - Context, error stack, ISO timestamp
  - Debug logs only in dev
  - Extensible for remote logging
- **See:** `docs/logger.md` for detailed usage

## 9. Remote Logging (Configurable)
- **How to Enable:**
  - Add to your `.env`:
    ```env
    NEXT_PUBLIC_REMOTE_LOGGING=true
    NEXT_PUBLIC_REMOTE_LOGGING_URL=https://your-log-server.example.com/log
    ```
  - Logger will POST logs to the configured URL when enabled.
- **Extensible:** Update `logger.ts` to support any remote logging backend.

## 10. Project Review & Recommendations
- **.gitkeep** files ensure empty folders are tracked by git.
- All major utilities are modular, documented, and SSR-safe.
- All sensitive browser data is encrypted at rest.
- Playwright and Prettier are set up for quality and consistency.
- Bundle analyzer and performance tools are ready for use.

### Recommendations
- Add more tests (unit/integration/E2E) for critical flows.
- Consider CI integration for tests and performance budgets.
- Expand i18n as needed.
- Monitor bundle size and performance regularly.
- Extend logger for production remote log aggregation if needed.

---

For further details on each utility, see the corresponding files in `src/utils/` and `docs/`.
