/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    // Actions
    primary: "#18181B",
    primaryText: "#F5F4F0",
    secondary: "#5E7385",
    secondaryText: "#FFFFFF",
    // Fixed dark-navy action fill (e.g. a secondary destructive button) —
    // intentionally the same in light and dark mode, unlike textPrimary.
    inkAction: "#033046",
    // Text
    textPrimary: "#18181B",
    textSecondary: "#60646C",
    textTertiary: "#9EA3AC",
    // Surfaces
    background: "#F2EFEA",
    surface: "#E6E2DB",
    surfaceRaised: "#E0E1E6",
    searchSurface: "#F9ECE0",
    // Structural
    border: "#DDDDDD",
    overlay: "rgba(0,0,0,0.4)",
    // State
    success: "#27AE60",
    warning: "#F5A623",
    error: "#FF3B30",
    // Guide verified badge (Figma: chip + status dot + check)
    verifiedBadge: "#FFB722",
    verifiedCheck: "#4AFF99",
    // Toggle
    toggleTrackOff: "#E0E1E6",
    toggleThumb: "#FFFFFF",
    // Bottom tab bar (floating pill)
    tabBarSurface: "#033046",
    tabBarInactive: "#FFFFFF",
    // Free tour modality chips
    modalityOutdoor: "#EB8D43",
    modalityIndoor: "#F4B44A",
    // Rating stars (Figma)
    star: "#FFB722",
  },
  dark: {
    // Actions
    primary: "#F5F4F0",
    primaryText: "#18181B",
    secondary: "#5E7385",
    secondaryText: "#FFFFFF",
    // Fixed dark-navy action fill (e.g. a secondary destructive button) —
    // intentionally the same in light and dark mode, unlike textPrimary.
    inkAction: "#033046",
    // Text
    textPrimary: "#FFFFFF",
    textSecondary: "#B0B4BA",
    textTertiary: "#6B7280",
    // Surfaces
    background: "#121214",
    surface: "#212225",
    surfaceRaised: "#2E3135",
    searchSurface: "#3A322C",
    // Structural
    border: "#333333",
    overlay: "rgba(0,0,0,0.6)",
    // State
    success: "#27AE60",
    warning: "#F5A623",
    error: "#FF453A",
    // Guide verified badge (Figma: chip + status dot + check)
    verifiedBadge: "#FFB722",
    verifiedCheck: "#4AFF99",
    // Toggle
    toggleTrackOff: "#333333",
    toggleThumb: "#FFFFFF",
    // Bottom tab bar (floating pill)
    tabBarSurface: "#033046",
    tabBarInactive: "#FFFFFF",
    // Free tour modality chips
    modalityOutdoor: "#EB8D43",
    modalityIndoor: "#F4B44A",
    // Rating stars (Figma)
    star: "#FFB722",
  },
} as const;

/**
 * Colores de las cartas del juego. Son fijos (no cambian con dark mode):
 * imitan una carta impresa, así que se ven igual en ambos temas.
 */
export const CardColors = {
  ink: "#141414",
  paper: "#F5F4F0",
  types: {
    presentacion: {
      gradient: ["#9AA2E8", "#6FC6B8", "#8A93DC"],
      accent: "#7F8BDB",
    },
    descomprimir: {
      gradient: ["#A2A8E6", "#C995D6", "#BE88CF"],
      accent: "#B98ACB",
    },
    perspectivas: {
      gradient: ["#5BBFAA", "#6D8C9E", "#5A6389"],
      accent: "#5BAE9F",
    },
    profundidad: {
      gradient: ["#F2A396", "#F5B1A6", "#F0E6A2"],
      accent: "#EE9C8E",
    },
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = {
  // Urbane Rounded — fuente principal (títulos y párrafos).
  // Nota: Urbane Rounded no tiene peso Regular(400); el texto normal (body)
  // usa Medium, que es lo más legible en esta display font redondeada.
  light: "UrbaneRounded-Light",
  regular: "UrbaneRounded-Medium",
  medium: "UrbaneRounded-Medium",
  semibold: "UrbaneRounded-DemiBold",
  bold: "UrbaneRounded-Bold",
  // Lexend Giga — textos de acento / tarjetas.
  accent: "LexendGiga-Regular",
  accentMedium: "LexendGiga-Medium",
  accentBold: "LexendGiga-Bold",
} as const;

/**
 * Escala tipográfica del design system (valores del Figma). Cada preset define
 * familia + tamaño + interlineado; el color lo maneja `Typography` (theme-aware),
 * no el preset. Usar vía `<Typography preset="title3" />` en lugar de px sueltos.
 */
export const TextPresets = {
  // Urbane Rounded — títulos (line-height 31).
  title1: { fontFamily: Fonts.bold, fontSize: 34, lineHeight: 31 },
  title2: { fontFamily: Fonts.bold, fontSize: 30, lineHeight: 31 },
  title3: { fontFamily: Fonts.bold, fontSize: 24, lineHeight: 31 },
  title4: { fontFamily: Fonts.bold, fontSize: 22, lineHeight: 31 },
  // Urbane Rounded — secundarios.
  subtitle: { fontFamily: Fonts.light, fontSize: 20, lineHeight: 25 },
  footnote: { fontFamily: Fonts.light, fontSize: 13, lineHeight: 26 },
  footnoteStrong: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 26 },
  // Lexend Giga — cuerpo / campos / botones / links.
  body: { fontFamily: Fonts.accent, fontSize: 14, lineHeight: 18 },
  field: { fontFamily: Fonts.accent, fontSize: 14, lineHeight: 26 },
  // Valor tipado en pills: misma familia/tamaño que `field`, sin LH 26 (rompe TextInput).
  fieldInput: { fontFamily: Fonts.accent, fontSize: 14 },
  option: { fontFamily: Fonts.accent, fontSize: 19, lineHeight: 26 },
  button: { fontFamily: Fonts.accentBold, fontSize: 20, lineHeight: 26 },
  buttonCompact: { fontFamily: Fonts.accentBold, fontSize: 18, lineHeight: 26 },
  linkSmall: { fontFamily: Fonts.accent, fontSize: 10, lineHeight: 26 },
  // Hint bajo un input (p. ej. requisitos de contraseña): Lexend Regular 9/26.
  inputHint: { fontFamily: Fonts.accent, fontSize: 9, lineHeight: 26 },
  // Texto legal (términos / privacidad): Lexend 9.5/22, letter-spacing ~3%.
  legal: {
    fontFamily: Fonts.accent,
    fontSize: 9.5,
    lineHeight: 22,
    letterSpacing: 0.3,
  },
  // Home / navegación (Urbane Rounded).
  userName: { fontFamily: Fonts.semibold, fontSize: 10, lineHeight: 26 },
  promoText: { fontFamily: Fonts.medium, fontSize: 12, lineHeight: 16 },
  sectionTitle: { fontFamily: Fonts.bold, fontSize: 20, lineHeight: 27 },
  cardTitle: { fontFamily: Fonts.medium, fontSize: 24, lineHeight: 31 },
  // Catálogo de free tours (tarjetas): título/precio Urbane, meta Lexend.
  cardPrice: { fontFamily: Fonts.semibold, fontSize: 30, lineHeight: 31 },
  cardMeta: { fontFamily: Fonts.accentMedium, fontSize: 11, lineHeight: 26 },
  cardRating: { fontFamily: Fonts.accentBold, fontSize: 12, lineHeight: 26 },
  // Listado de guías escritas: título Lexend Bold 12/26, subtítulo Bold 9/15.
  listCardTitle: { fontFamily: Fonts.accentBold, fontSize: 12, lineHeight: 26 },
  listCardSubtitle: { fontFamily: Fonts.accentBold, fontSize: 9, lineHeight: 15 },
  // Detalle de guía escrita: título y "Día X" Bold 12/16, cuerpo Light 12/16.
  guideHeading: { fontFamily: Fonts.bold, fontSize: 12, lineHeight: 16 },
  guideBody: { fontFamily: Fonts.light, fontSize: 12, lineHeight: 16 },
  // Nombre de guía en listados: Urbane DemiBold 15/26.
  guideName: { fontFamily: Fonts.semibold, fontSize: 15, lineHeight: 26 },
  // Detalle / alta de guía privado: ciudades Lexend 12/26, sección Urbane Bold 14/24, ciudad Bold 18, ítems Light 12.5/13.
  guidePlaces: { fontFamily: Fonts.accentBold, fontSize: 12, lineHeight: 26 },
  accentSection: { fontFamily: Fonts.bold, fontSize: 14, lineHeight: 24 },
  placeTitle: { fontFamily: Fonts.bold, fontSize: 18, lineHeight: 18 },
  placeItem: { fontFamily: Fonts.light, fontSize: 12.5, lineHeight: 13 },
  // Detalle de contenido (free tour, etc.): título DemiBold 24/26, bajada Light 12/15.
  contentTitle: { fontFamily: Fonts.semibold, fontSize: 24, lineHeight: 26 },
  contentSubtitle: { fontFamily: Fonts.light, fontSize: 12, lineHeight: 15 },
  // Secciones del recorrido adquirido: Bold 15/100% (color lo pone Typography).
  contentSectionTitle: { fontFamily: Fonts.bold, fontSize: 15, lineHeight: 15 },
  // Mi contenido — bloque Guía privado: título Bold 16/27; hint Medium 11/14 (DemiBold en el highlight).
  contentBlockTitle: { fontFamily: Fonts.bold, fontSize: 16, lineHeight: 27 },
  // Mi contenido — títulos de sección (Mis Free tours / Mis Guías escritas): Bold 15/26.
  contentSectionHeading: { fontFamily: Fonts.bold, fontSize: 15, lineHeight: 26 },
  contentHint: { fontFamily: Fonts.medium, fontSize: 11, lineHeight: 14 },
  // Parada / punto gastronómico: nombre Medium 12.5/17, descripción Light 12.5/17.
  pointName: { fontFamily: Fonts.medium, fontSize: 12.5, lineHeight: 17 },
  pointBody: { fontFamily: Fonts.light, fontSize: 12.5, lineHeight: 17 },
  helperText: { fontFamily: Fonts.light, fontSize: 12, lineHeight: 14 },
  // Hint del mapa de paradas: Medium 12/15; el número va DemiBold (`weight="semibold"`).
  captionHint: { fontFamily: Fonts.medium, fontSize: 12, lineHeight: 15 },
  inputLabel: { fontFamily: Fonts.medium, fontSize: 12, lineHeight: 26 },
  inputText: { fontFamily: Fonts.light, fontSize: 12, lineHeight: 26 },
  barTitle: { fontFamily: Fonts.medium, fontSize: 13, lineHeight: 31 },
  // Ajustes: título de acordeón Urbane DemiBold 13/26; ítems Lexend Bold 10.5/26.
  accordionTitle: { fontFamily: Fonts.semibold, fontSize: 13, lineHeight: 26 },
  settingsItem: { fontFamily: Fonts.accentBold, fontSize: 10.5, lineHeight: 26 },
  totalLabel: { fontFamily: Fonts.accentMedium, fontSize: 14, lineHeight: 14 },
  priceValue: { fontFamily: Fonts.semibold, fontSize: 24, lineHeight: 24 },
  // Pills compactas (Mis viajes): LH 14 es la altura del chip.
  pillChip: { fontFamily: Fonts.accentBold, fontSize: 11, lineHeight: 14 },
  // Rating hero: número grande + link de comentarios (Figma detalle / valoraciones).
  ratingValue: { fontFamily: Fonts.bold, fontSize: 40, lineHeight: 48 },
  reviewsLink: { fontFamily: Fonts.bold, fontSize: 9, lineHeight: 15 },
  // Valoraciones: headings 16/100%, autor 16/21, comentario Light 14/18.
  reviewsHeading: { fontFamily: Fonts.semibold, fontSize: 16, lineHeight: 16 },
  reviewAuthor: { fontFamily: Fonts.semibold, fontSize: 16, lineHeight: 21 },
  reviewComment: { fontFamily: Fonts.light, fontSize: 14, lineHeight: 18 },
  // Label "Idioma de la traducción": Urbane DemiBold 14/26.
  languageLabel: { fontFamily: Fonts.semibold, fontSize: 14, lineHeight: 26 },
  // Nombre de idioma en el pill / lista de filtros: Lexend Regular 15/24, tracking 0.5.
  selectValue: {
    fontFamily: Fonts.accent,
    fontSize: 15,
    lineHeight: 24,
    letterSpacing: 0.5,
  },
  // Opciones del menú de filtros: mismo cuerpo 15/24 que los idiomas, Urbane DemiBold.
  filterLabel: { fontFamily: Fonts.semibold, fontSize: 15, lineHeight: 24 },
  // Detalle: labels de campo ("Duración:", "Guía:") en Urbane Medium.
  fieldLabel: { fontFamily: Fonts.medium, fontSize: 17, lineHeight: 26 },
  // Formulario subir free tour: intro Light 11/15; labels Medium 15/26 y 15/18.
  formIntro: { fontFamily: Fonts.light, fontSize: 11, lineHeight: 15 },
  formLabel: { fontFamily: Fonts.medium, fontSize: 15, lineHeight: 26 },
  formLabelTight: { fontFamily: Fonts.medium, fontSize: 15, lineHeight: 18 },
  // Párrafo / label de cuerpo en Urbane (brand) — hueco entre footnote(13) y subtitle(20).
  // Para el valor en negrita usar bodyText + weight="bold".
  bodyText: { fontFamily: Fonts.medium, fontSize: 16, lineHeight: 24 },
  // Párrafo liviano centrado (pantallas de éxito / confirmaciones).
  bodyLight: { fontFamily: Fonts.light, fontSize: 15, lineHeight: 22 },
  tabLabel: { fontFamily: Fonts.semibold, fontSize: 11, lineHeight: 14 },
  // Modales (Urbane Rounded). line-height 100% ≈ fontSize.
  modalTitle: { fontFamily: Fonts.bold, fontSize: 18, lineHeight: 18 },
  modalBody: { fontFamily: Fonts.medium, fontSize: 15, lineHeight: 15 },
  // Datos de contacto en modal (email / nombre / teléfono).
  contactLine: { fontFamily: Fonts.accent, fontSize: 13, lineHeight: 26 },
  // Confirmar / cancelar (cerrar sesión, salir, borrar): Urbane DemiBold 16/100%.
  confirmTitle: { fontFamily: Fonts.semibold, fontSize: 16, lineHeight: 16 },
  // Términos / privacidad (pantallas de Ajustes): Urbane Light 12/100%.
  documentBody: { fontFamily: Fonts.light, fontSize: 12, lineHeight: 12 },
  // Contacto (Ajustes): intro Light 14/17, email Bold 15/17 subrayado.
  contactIntro: { fontFamily: Fonts.light, fontSize: 14, lineHeight: 17 },
  contactEmail: { fontFamily: Fonts.bold, fontSize: 15, lineHeight: 17 },
  // Diálogos de resultado (compra OK / error): DemiBold 20 + Light 14, LH 100%.
  dialogTitle: { fontFamily: Fonts.semibold, fontSize: 20, lineHeight: 20 },
  dialogBody: { fontFamily: Fonts.light, fontSize: 14, lineHeight: 18 },
} as const;

export type TextPreset = keyof typeof TextPresets;

/**
 * Valor de un `TextInput` de código (`inputText` sin line-height).
 * El LH 26 del Figma es el recuadro del texto, no el del campo: en RN
 * despega el valor del centro vertical del pill.
 */
export const CodeInputStyle = {
  fontFamily: TextPresets.inputText.fontFamily,
  fontSize: TextPresets.inputText.fontSize,
  paddingVertical: 0,
  includeFontPadding: false,
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BorderRadius = {
  small: 4,
  medium: 8,
  large: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
} as const;

export const FontSize = {
  micro: 8,
  tiny: 10,
  compact: 11,
  caption: 12,
  bodySmall: 14,
  body: 16,
  h3: 18,
  h2: 22,
  h1: 28,
  display: 36,
} as const;

export const LineHeight = {
  micro: 10,
  tiny: 12,
  compact: 14,
  caption: 16,
  bodySmall: 20,
  body: 24,
  h3: 24,
  h2: 28,
  h1: 34,
  display: 44,
} as const;

export const InputHeight = 56;

export const Opacity = {
  pressed: 0.85,
  pressedStrong: 0.7,
  disabled: 0.5,
  starEmpty: 0.3,
} as const;

export const Animation = {
  fast: 150,
  normal: 200,
  slow: 250,
} as const;

export const IconSize = {
  small: 14,
  medium: 18,
  large: 20,
  xlarge: 24,
  xxlarge: 32,
} as const;

/** Proporción alto/ancho de una carta (similar a una carta de póker). */
export const CardAspectRatio = 1.42;
export const CardMaxWidth = 340;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
