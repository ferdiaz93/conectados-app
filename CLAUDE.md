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
├── app/               # Expo Router pages (file-based routing)
│   ├── _layout.tsx    # Root layout (fonts, gesture handler, safe area)
│   ├── index.tsx      # Game screen: type filter + card deck
│   ├── history.tsx    # Seen cards (session history)
│   └── components/    # Screen components (deck stack, card faces, illustrations, history row)
├── components/
│   ├── atoms/         # Truly generic primitives: Button, Typography, Badge, Avatar, Icon, etc.
│   ├── molecules/     # Truly generic composed components (no screen-specific logic)
│   └── organisms/     # Truly generic complex components: BottomSheet, ImageCarousel, etc.
├── constants/
│   └── theme.ts       # Colors (light/dark), CardColors, Spacing, BorderRadius, Fonts
├── data/
│   ├── cards.json     # Card questions grouped by type — edit questions here
│   └── cards.ts       # Typed card list, shuffle and deck builder
├── game/
│   ├── history-context.tsx      # Persisted history of flipped cards (AsyncStorage; HistoryProvider / useHistory)
│   └── orientation-context.tsx  # 180° "table mode" rotation of the whole app (OrientationProvider / useOrientation)
├── i18n/              # i18next setup + es/en UI strings (app starts in Spanish)
└── hooks/             # use-theme, use-color-scheme (follows the system theme)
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
- **Platform variants**: files ending in `.web.ts(x)` override the default on web (e.g., `use-color-scheme.web.ts`).
- **Forms**: use `react-hook-form` with `yup` schemas via `@hookform/resolvers/yup`. Use `Controller` to wire up custom inputs. Validation logic lives in yup schemas, not in RHF `rules`.
- **Toasts**: use `react-native-toast-message` instead of `Alert.alert()` for user-facing errors and success messages. Toast config is themed via `createToastConfig()` in `components/atoms/toast-config.tsx`.
- **TextInput atom**: `@/components/atoms/text-input` extends `RNTextInputProps` and adds `label` and `error` props. Use it with RHF `Controller`.
- **SafeScrollView atom**: `@/components/atoms/safe-scroll-view` handles safe area insets + KeyboardAvoidingView. Use it for full-screen scrollable forms.
- **Navigation**: Expo Router handles routing. Authenticated screens are wrapped in `AuthGuard` (`app/_layout.tsx`); auth screens in `GuestGuard`. Dynamic routes use `[param]` convention.
- **Cards**: questions live in `src/data/cards.json`; card gradients live in `CardColors` (`constants/theme.ts`) and are fixed across light/dark mode.
- **Removed features**: universal links, payments, maps, media, push, analytics and app reviews were removed from this template. See `docs/removed-features.md` before re-adding any of them.
