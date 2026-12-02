/**
 * Colors for content rendered on top of the full-bleed onboarding photos.
 * Text must stay legible over the image regardless of light/dark mode, so these
 * are fixed values rather than theme tokens.
 */
export const OnImage = {
  scrimGradient: ['rgba(4,40,58,0)', 'rgba(4,40,58,0.55)', 'rgba(4,40,58,0.97)'] as const,
  scrimSolid: '#04283A',
  textPrimary: '#FFFFFF',
  textSecondary: 'rgba(255,255,255,0.82)',
  dotInactive: 'rgba(255,255,255,0.45)',
} as const;
