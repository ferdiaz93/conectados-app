import { useRouter } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { OnboardingScreen } from '@/components/organisms/onboarding/onboarding-screen';

import { getOnboardingSlides } from './slides';

export default function OnboardingIndexScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const slides = useMemo(() => getOnboardingSlides(t), [t]);

  const handleFinish = useCallback(() => {
    router.replace('/auth/login' as never);
  }, [router]);

  return <OnboardingScreen slides={slides} onFinish={handleFinish} />;
}
