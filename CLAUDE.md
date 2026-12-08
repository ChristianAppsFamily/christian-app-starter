# CLAUDE.md: rules for AI sessions in this repo

This repo is the **Christian App Empire Expo starter**. Every app is created
from it with GitHub's "Use this template" button. Read this file before you
change anything.

## Folder rules (most important)

| Path | What it is | May you edit it? |
| --- | --- | --- |
| `app.brand.ts` | Everything that changes per app: name, ids, colors, icons, links, feature flags | **Yes.** This is the first file to change for a new app |
| `.env` | API keys (`EXPO_PUBLIC_*`). Template in `.env.example` | Yes (never commit `.env`) |
| `src/app/` | Screens (Expo Router). Each app's unique features go here | **Yes.** Build features here |
| `src/components/` | UI components that belong to this app | Yes |
| `src/theme/` | Colors, fonts, spacing, built from `app.brand.ts` | Rarely. Change colors in `app.brand.ts` instead |
| `src/core/` | Shared plumbing: config, storage, onboarding state, settings, auth (Supabase), UI primitives (later stages add payments, ads, analytics, crash reporting) | **NO. Do not edit `src/core` unless the user explicitly asks you to.** |
| `app.config.ts` | Native config generated from `app.brand.ts` + `.env` | Only to add a config plugin a new feature needs |
| `supabase/` | Supabase edge functions (Deno), e.g. `delete-account` | Add new functions freely; don't change `delete-account` unless asked |

If a feature seems to need a change in `src/core`, stop and ask the user first.
Usually the right fix is a new screen/component in `src/app` or
`src/components` that *uses* core's hooks and components.

## How to build on top of core

- Imports: `@/core/...`, `@/theme`, `@/components/...`, and `@brand` (= `app.brand.ts`).
- UI: use `Screen`, `Text`, `Button`, `Card`, `ListItem`, `ListSection` from `@/core/ui`, and `useTheme()` from `@/theme`. Never hard-code colors; use `useTheme().colors`.
- Config: read flags/links from `@/core/config` (`features`, `links`, `env`).
- Storage: `storage` from `@/core/storage` (namespaced AsyncStorage with JSON).
- Auth: `useAuth()` from `@/core/auth` gives `user`, `session`, `signOut()`, `deleteAccount()` etc. Query data with `supabase` from `@/core/auth` (it is `null` when keys aren't set, so guard with `supabase?.`).
- Database tables that hold user data must reference `auth.users(id) on delete cascade` so account deletion removes them.
- New tab: add a file in `src/app/(tabs)/` and a `<Tabs.Screen>` in `src/app/(tabs)/_layout.tsx`.
- New full-screen/modal route: add a file in `src/app/` and a `<Stack.Screen>` inside the main `Stack.Protected` block in `src/app/_layout.tsx`. Don't change the guards.
- Keys: add new keys to `.env.example` and `src/core/config/env.ts` (ask first, since that file is in core). Always access them as `process.env.EXPO_PUBLIC_NAME` written out in full.

## Expo has changed: do not trust your training data

This project uses **Expo SDK 58**. Expo ships breaking changes every SDK
release. Before using an Expo, EAS or React Native API, check the installed
types in `node_modules` or the versioned docs at
`https://docs.expo.dev/versions/v58.0.0/` (index: https://docs.expo.dev/llms.txt).

## Commands

```bash
npx expo install <package>   # ALWAYS use this instead of npm install (picks SDK-compatible versions)
npx expo start               # dev server
npm run typecheck            # tsc --noEmit
npm run lint                 # expo lint
npx expo-doctor              # dependency / config health check
```

Run `npm run typecheck` and `npm run lint` before declaring any task done.

## Other rules

- Node ≥ 22.18 is required (`app.config.ts` imports `app.brand.ts` using Node's built-in TypeScript support).
- `ios/` and `android/` are generated (Continuous Native Generation). Never create or edit them by hand; use `app.config.ts` and config plugins.
- Native modules (RevenueCat, AdMob, etc.) don't run in Expo Go. Use a development build (`eas build --profile development`).
- Never commit real keys. Server secrets (Supabase service role key, Sentry auth token) must never use the `EXPO_PUBLIC_` prefix.
