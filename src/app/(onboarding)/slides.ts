import type { TFunction } from 'i18next';
import type { ImageSourcePropType } from 'react-native';

import type { OnboardingSlide } from '@/components/organisms/onboarding/onboarding-slide';

type SlideDefinition = {
  id: string;
  image: ImageSourcePropType;
  titleFontSize?: number;
};

const IMAGES = {
  london: require('@/assets/images/onboarding/london.jpg'),
  lisbon: require('@/assets/images/onboarding/lisbon.jpg'),
  cordoba: require('@/assets/images/onboarding/cordoba.jpg'),
} as const;

const SLIDES: SlideDefinition[] = [
  { id: 'slide-1', image: IMAGES.london },
  { id: 'slide-2', image: IMAGES.lisbon },
  // Figma: la slide 3 usa título 22px (el resto 24).
  { id: 'slide-3', image: IMAGES.cordoba, titleFontSize: 22 },
];

export function getOnboardingSlides(t: TFunction): OnboardingSlide[] {
  return SLIDES.map((slide) => ({
    ...slide,
    title: t(`onboarding.slides.${slide.id}.title`),
    subtitle: t(`onboarding.slides.${slide.id}.subtitle`),
    titleFontSize: slide.titleFontSize,
  }));
}
