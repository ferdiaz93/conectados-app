# React Native Template — Project Context

## Overview

Mobile app built with Expo (React Native). Uses file-based routing via Expo Router. Organized following a **vertical slice + atomic design** hybrid architecture.

## Tech Stack

| Category     | Library                                                                           |
| ------------ | --------------------------------------------------------------------------------- |
| Framework    | Expo ~55 / React Native 0.83                                                      |
| Routing      | expo-router (file-based)                                                          |
| Navigation   | @react-navigation/bottom-tabs, react-native-screens                               |
| State / Data | @tanstack/react-query v5                                                          |
| Forms        | react-hook-form + @hookform/resolvers + yup                                       |
| Toasts       | react-native-toast-message (custom config in `components/atoms/toast-config.tsx`) |
| HTTP         | axios                                                                             |
| Animation    | react-native-reanimated v4, react-native-gesture-handler                          |
| Images       | expo-image                                                                        |
| Icons        | react-native-heroicons, @expo/vector-icons                                        |
| Storage      | expo-secure-store                                                                 |
| Safe area    | react-native-safe-area-context                                                    |
| Language     | TypeScript (strict)                                                               |

## Project Structure

```
src/
├── api/               # Axios client + React Query hooks (auth/, profile/)
├── app/               # Expo Router pages (file-based routing)
│   ├── _layout.tsx    # Root layout + AuthGuard / GuestGuard
│   ├── index.tsx      # Entry redirect: language → onboarding → auth → tabs
│   ├── (language)/    # Language picker
│   ├── (onboarding)/  # Onboarding slides
│   ├── auth/          # Login, register, forgot/verify/reset password
│   ├── (tabs)/        # Home + Settings tabs
│   ├── profile/       # Profile view + edit
│   └── settings/      # Terms, privacy, contact, FAQs, language
├── auth/              # Auth context, secure storage, onboarding flag
├── components/
│   ├── atoms/         # Truly generic primitives: Button, Typography, Badge, Avatar, Icon, etc.
│   ├── molecules/     # Truly generic composed components (no screen-specific logic)
│   ├── organisms/     # Truly generic complex components: BottomSheet, ImageCarousel, etc.
│   └── app/           # Shared across screens but app-specific, split by domain
│       └── settings/
├── constants/
│   └── theme.ts       # Colors (light/dark), Spacing, BorderRadius, Fonts
├── i18n/              # i18next setup + es/en locales
└── hooks/             # use-theme, use-color-scheme (native + web variants)
```

## Path Aliases

- `@/*` → `src/*`
- `@/assets/*` → `assets/*`

## Architecture: Vertical Slices + Atomic Design

The project follows a **vertical slice** model: each screen owns its components. Generic shared components live in `components/`.

**Decision rule — where does a component live?**

| Used in...                                  | Location                                                                   |
| ------------------------------------------- | -------------------------------------------------------------------------- |
| Only one screen                             | `app/<screen>/components/`                                                 |
| Two or more screens, generic and portable    | `components/atoms/`, `molecules/`, or `organisms/` depending on complexity |
| Two or more screens, app-domain specific    | `components/app/<domain>/`                                                 |

**Never** put a screen-specific component in `components/` just because it seems "reusable someday". Move it only when it's actually reused.

**Atomic design applies only to `atoms/molecules/organisms/`** (the generic layer). The test is portability: could this component be dropped into another project as-is? `Button`, `Typography` and `BottomSheet` pass, so they live there.

- `atoms/` — primitives with no business logic (Button, Typography, Badge, Icon, TextInput, etc.)
- `molecules/` — compositions of atoms with no screen-specific logic (FormField, MenuItem, etc.)
- `organisms/` — complex, self-contained UI blocks reused across multiple screens (BottomSheet, ImageCarousel, etc.)

**`components/app/` is the domain layer**: shared between screens, but it speaks this app's domain, so it would not travel to another project. Organized by domain (`app/settings/`), not by complexity.

## Key Conventions

- **Component placement**: screen-specific components go in `app/<screen>/components/`, not in `components/`.
- **Theme**: always use values from `@/constants/theme` (Spacing, BorderRadius, Colors) — no hardcoded values.
- **Dark mode**: use `useTheme()` hook to get current theme colors, never reference Colors directly.
- **Icons**: use `react-native-heroicons` outline/solid variants. Icon type is `HeroIconComponent` from `@/components/atoms/icon`.
- **Env vars**: `.env` (local) and EAS env vars (per environment) feed `app.config.ts` → `extra.eas` → `@/environment/environment`. See `.env.example`.
- **Platform variants**: files ending in `.web.ts(x)` override the default on web (e.g., `use-color-scheme.web.ts`).
- **Forms**: use `react-hook-form` with `yup` schemas via `@hookform/resolvers/yup`. Use `Controller` to wire up custom inputs. Validation logic lives in yup schemas, not in RHF `rules`.
- **Toasts**: use `react-native-toast-message` instead of `Alert.alert()` for user-facing errors and success messages. Toast config is themed via `createToastConfig()` in `components/atoms/toast-config.tsx`.
- **TextInput atom**: `@/components/atoms/text-input` extends `RNTextInputProps` and adds `label` and `error` props. Use it with RHF `Controller`.
- **SafeScrollView atom**: `@/components/atoms/safe-scroll-view` handles safe area insets + KeyboardAvoidingView. Use it for full-screen scrollable forms.
- **Navigation**: Expo Router handles routing. Authenticated screens are wrapped in `AuthGuard` (`app/_layout.tsx`); auth screens in `GuestGuard`. Dynamic routes use `[param]` convention.
- **Removed features**: universal links, payments, maps, media, push, analytics and app reviews were removed from this template. See `docs/removed-features.md` before re-adding any of them.
