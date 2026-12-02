# Funcionalidades removidas del template (app)

Este template salió de `tripxo-app` y se limpió para dejar solo la base:
idioma → onboarding → auth (login, registro, recuperar contraseña con código) →
tabs (Inicio, Ajustes), perfil (ver/editar), ajustes legales/contacto/FAQs y
eliminar cuenta.

Todo lo que se sacó sigue disponible en git. Para recuperar un archivo:

```bash
# Estado del template antes de la limpieza (copia 1:1 de tripxo-app)
git show 0526be6:<ruta>

# o directamente desde el repo original
git -C ~/Documents/hitocean/tripxo-app show 3e6f4b3:<ruta>
```

El back tiene su propio documento en `backend-laravel-template/docs/removed-features.md`.
Cada sección indica qué parte vive en el back.

---

## Dominio de Tripxo (roles turista / guía / invitado)

**Qué hacía:** la app tenía tres roles (`tourist`, `guide`, `guest`) con un selector
de rol, onboarding y tabs por rol, y todo el dominio de free tours, guías escritas,
guías privados, reseñas, favoritos, cupones/gift codes, métricas y notificaciones in-app.

**Cómo quedó:** un único tipo de usuario. El flujo de turista se usó como base:

| Antes (tripxo)                         | Ahora (template)               |
| -------------------------------------- | ------------------------------ |
| `src/app/(tourist)/auth/*`             | `src/app/auth/*`               |
| `src/app/(tourist)/(tabs)/{index,settings}` | `src/app/(tabs)/{index,settings}` |
| `src/app/(tourist)/profile/*`          | `src/app/profile/*`            |
| `src/app/(tourist)/settings/*`         | `src/app/settings/*`           |
| `src/app/(tourist)/onboarding/*`       | `src/app/(onboarding)/*`       |
| `src/api/tourist/{auth,profile}-*`     | `src/api/{auth,profile}/*`     |
| `src/auth/role-context.tsx`            | eliminado                      |

Endpoints: `/api/app/tourists/*` pasó a `/api/app/*` (ver back).

**Para agregar roles de nuevo:** recuperar `src/auth/role-context.tsx`, el
`RoleProvider` en `src/app/_layout.tsx`, `src/app/(role)/` y los guards por rol
(`AuthGuard`/`GuestGuard` del `_layout.tsx` original).

---

## Universal links / App links

**Qué hacía:** links compartibles `https://<dominio>/...` que abren la app (o una
web de fallback si no está instalada). Se usaban para compartir free tours, guías
escritas y guías privados, y en los mails de recuperación de contraseña.

**Archivos (app):**
- `app.config.ts`: `ios.associatedDomains` (`applinks:<dominio>`) y
  `android.intentFilters` (`autoVerify`, `scheme: https`, `host: <dominio>`).
- `src/environment/environment.ts`: `universalLinkDomain`.
- `src/utils/{free-tour,written-guide,private-guide}-share-url.ts`: arman la URL.
- `src/app/free-tours/[id]/e/[code].tsx`: ruta que recibe el deep link.

**Env:** `UNIVERSAL_LINK_DOMAIN` (ej. `link.miapp.com`).

**Back:** sirve `/.well-known/apple-app-site-association`, `/.well-known/assetlinks.json`
y la página de fallback en el dominio de links.

**Para reimplementar:**
1. Definir el dominio y agregar `UNIVERSAL_LINK_DOMAIN` a `.env` / EAS.
2. Volver a agregar `associatedDomains` e `intentFilters` en `app.config.ts`.
3. Reconstruir el binario (`expo prebuild` / EAS build): cambia el entitlement nativo.
4. Implementar en el back los endpoints `.well-known` (ver doc del back).
5. Crear las rutas de Expo Router que coincidan con los paths compartidos.

---

## Pagos (RevenueCat / in-app purchases)

**Qué hacía:** compra de free tours con in-app purchases vía RevenueCat. El back
confirmaba la compra y recibía webhooks de RevenueCat para reconciliar/reembolsar.

**Archivos (app):**
- `src/purchases/revenuecat.ts`: `Purchases.configure` con la key según plataforma
  (o la del Test Store).
- `src/purchases/revenuecat-registrar.tsx`: hace `logIn` / `logOut` en RevenueCat
  según la sesión (montado en el `_layout.tsx` raíz).
- `src/purchases/purchase-package.ts`, `use-purchase-package-mutation.ts`.
- `src/app/(tourist)/free-tours/[id]/purchase.tsx`: pantalla de compra.

**Paquetes:** `react-native-purchases` (requiere dev client, no funciona en Expo Go).

**Env:** `REVENUECAT_USE_TEST_STORE`, `REVENUECAT_TEST_API_KEY`,
`REVENUECAT_IOS_API_KEY`, `REVENUECAT_ANDROID_API_KEY`.

**Back:** webhook `POST /api/webhooks/revenuecat` + `REVENUECAT_WEBHOOK_SECRET`.
Los payouts a guías (Revolut) también se sacaron (ver doc del back).

**Para reimplementar:**
1. `yarn add react-native-purchases` y reconstruir el dev client.
2. Recuperar `src/purchases/` y montar el registrar en `_layout.tsx`.
3. Agregar las keys a `.env` / EAS y a `extra.eas` en `app.config.ts`.
4. Configurar productos/offerings en RevenueCat y el webhook en el back.

---

## Mapas (Google Maps)

**Qué hacía:** mapas con `react-native-maps` (provider Google) para cargar puntos de
un free tour y para reproducirlo; geocoding y autocompletado de lugares con la API
de Google.

**Archivos (app):**
- `plugins/with-google-maps.js`: config plugin que inyecta la API key nativa
  (en iOS evita el pod obsoleto `react-native-google-maps`).
- `app.config.ts`: `android.config.googleMaps.apiKey` y el plugin anterior.
- `app.json`: `NSLocationWhenInUseUsageDescription`.
- `src/components/molecules/map-marker.tsx`,
  `src/components/molecules/form/google-places-input.tsx`.

**Paquetes:** `react-native-maps`.

**Env:** `GOOGLE_MAPS_API_KEY`.

**Para reimplementar:** `yarn add react-native-maps`, recuperar el plugin y la
config de `app.config.ts`, agregar la key, y reconstruir el binario.

---

## Media (subida de archivos, video y audio)

**Qué hacía:** subida de fotos/videos/audios (perfil, free tours, guías privados).
Las imágenes iban a S3 con URLs firmadas; los videos/audios a Mux (direct uploads)
y se reproducían con playback firmado.

**Archivos (app):**
- `src/api/signed-upload.ts`: sube un archivo local a una URL firmada.
- `src/hooks/use-media-source-picker.tsx` + `src/components/organisms/media-source-sheet.tsx`:
  hoja para elegir cámara/galería/archivo.
- `src/components/organisms/media-player/`: reproductor de video/audio.
- `src/utils/probe-local-media-duration.ts`: valida la duración antes de subir.
- La foto de perfil (`photo` en `PATCH me/profile`) se sacó de `src/app/profile/edit.tsx`.

**Paquetes:** `expo-image-picker`, `expo-document-picker`, `expo-file-system`,
`expo-video`, `expo-audio` (y sus entradas en `plugins` de `app.json` con los textos
de permisos de cámara/fotos).

**Back:** S3 (`league/flysystem-aws-s3-v3`), Mux (`muxinc/mux-php`), webhook
`/api/webhooks/mux`, MinIO en `docker-compose.yml` para desarrollo.

**Para reimplementar:** reinstalar los paquetes, recuperar los archivos de arriba,
volver a agregar los plugins/permisos en `app.json` y la parte del back.

---

## Push notifications

**Qué hacía:** pedir permiso, registrar el token FCM del dispositivo en el back,
abrir la pantalla correcta al tocar una notificación y sincronizar el badge. Además
había un inbox de notificaciones in-app.

**Archivos (app):**
- `src/notifications/`: `push-notifications.ts`, `push-token-registrar.tsx`,
  `push-notification-opener.tsx`, `use-prompt-push-permission-once.ts`, etc.
- `src/components/app/settings/use-settings-push-toggle.ts`: toggle en Ajustes.
- `app.config.ts`: entitlement `aps-environment` (development/production según
  `EAS_BUILD_PROFILE`).
- `app.json`: plugins `@react-native-firebase/app`, `@react-native-firebase/messaging`,
  `expo-notifications`, `expo-build-properties` (`useFrameworks: static` +
  `forceStaticLinking` para RNFB) y `plugins/with-rnfirebase-cocoapods.js`.
- `GoogleService-Info.plist`, `google-services.json`, `firebase.json`.

**Paquetes:** `@react-native-firebase/app`, `@react-native-firebase/messaging`,
`expo-notifications`, `expo-device`, `expo-build-properties`.

**Back:** `POST me/device`, `PATCH me/preference`, envío con FCM HTTP v1
(`FIREBASE_CREDENTIALS` / `FIREBASE_CREDENTIALS_PATH`).

**Para reimplementar:** crear el proyecto de Firebase, bajar los archivos de config,
reinstalar los paquetes y plugins, recuperar `src/notifications/` y montar
`PushTokenRegistrar` + `PushNotificationOpener` en `_layout.tsx`, y la parte del back.

---

## Analytics (Firebase Analytics)

**Qué hacía:** eventos de pantalla y de interacción (`log*`) en casi todas las pantallas.

**Archivos (app):** `src/analytics/` (`analytics.ts`, constantes y eventos).

**Paquetes:** `@react-native-firebase/analytics` (comparte setup con push: necesita
`@react-native-firebase/app` y los archivos de Firebase).

**Para reimplementar:** reinstalar el paquete, recuperar `src/analytics/` y agregar
los `log*` en las pantallas que interesen.

---

## Valoración de la app (app review)

**Qué hacía:** después de ciertos eventos pedía una valoración (caritas + comentario)
y, si era positiva, abría el diálogo nativo de la tienda. El feedback negativo se
enviaba por mail desde el back.

**Archivos (app):** `src/app-review/` (`AppReviewHost`, triggers, storage).

**Paquetes:** `expo-store-review`.

**Back:** `POST me/app-feedback` + tabla `app_review_prompts`.

---

## Feature flag de release (`RELEASE_GATED_FEATURES_ENABLED`)

**Qué hacía:** apagaba temporalmente algunas pantallas de Ajustes, eliminar cuenta y
el pedido de valoración según el plan de releases de Tripxo.

**Archivos:** `src/constants/feature-flags.ts`, `src/app/components/release-gate.tsx`.

Se sacó porque era específico de ese plan de releases; ahora esas pantallas están
siempre habilitadas.
