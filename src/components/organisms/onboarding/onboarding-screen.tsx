import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import { ChevronLeftIcon } from 'react-native-heroicons/outline';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { markOnboardingSeen } from '@/auth/onboarding-storage';
import { Button } from '@/components/atoms/button';
import { Icon } from '@/components/atoms/icon';
import { Typography } from '@/components/atoms/typography';
import { Opacity, Spacing } from '@/constants/theme';

import { OnImage } from './on-image-colors';
import { OnboardingSlide } from './onboarding-slide';
import type { OnboardingSlide as OnboardingSlideItem } from './onboarding-slide';
import { PaginationDots } from './pagination-dots';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

type OnboardingScreenProps = Readonly<{
  slides: OnboardingSlideItem[];
  onFinish: () => void;
  /** 0-based slide index; fires on mount and whenever the active slide changes */
  onSlideChange?: (index: number) => void;
  /** Skip press with current 0-based index; caller decides analytics (e.g. only index 0) */
  onSkip?: (index: number) => void;
}>;

export function OnboardingScreen({
  slides,
  onFinish,
  onSlideChange,
  onSkip,
}: OnboardingScreenProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const flatListRef = useRef<FlatList>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [controlsHeight, setControlsHeight] = useState(200);

  const isLast = activeIndex === slides.length - 1;
  const buttonLabel = isLast ? t('onboarding.enter') : t('onboarding.continue');

  useEffect(() => {
    void markOnboardingSeen();
  }, []);

  useEffect(() => {
    onSlideChange?.(activeIndex);
  }, [activeIndex, onSlideChange]);

  function goToIndex(index: number) {
    flatListRef.current?.scrollToIndex({ index, animated: true });
    setActiveIndex(index);
  }

  function handleNext() {
    if (isLast) {
      onFinish();
      return;
    }
    goToIndex(activeIndex + 1);
  }

  function handleBack() {
    router.replace('/(language)' as never);
  }

  function handleSkip() {
    onSkip?.(activeIndex);
    onFinish();
  }

  function handleMomentumEnd(e: NativeSyntheticEvent<NativeScrollEvent>) {
    setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH));
  }

  function handleControlsLayout(e: LayoutChangeEvent) {
    setControlsHeight(e.nativeEvent.layout.height);
  }

  return (
    <View style={[styles.container, { backgroundColor: OnImage.scrimSolid }]}>
      <StatusBar style="light" />

      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <OnboardingSlide
            slide={item}
            width={SCREEN_WIDTH}
            bottomOffset={controlsHeight + Spacing.three}
          />
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumEnd}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
      />

      <LinearGradient
        colors={['rgba(4,40,58,0.35)', 'rgba(4,40,58,0)']}
        style={[styles.topScrim, { height: insets.top + Spacing.six }]}
        pointerEvents="none"
      />

      <View style={[styles.topBar, { top: insets.top + Spacing.two }]}>
        <Pressable
          onPress={handleBack}
          hitSlop={12}
          accessibilityRole="button"
          accessibilityLabel={t('onboarding.back')}
        >
          <Icon icon={ChevronLeftIcon} size={28} color={OnImage.textPrimary} strokeWidth={2} />
        </Pressable>
        {!isLast ? (
          <Pressable
            onPress={handleSkip}
            hitSlop={12}
            accessibilityRole="button"
            accessibilityLabel={t('onboarding.skip')}
          >
            <Typography weight="semibold" style={{ color: OnImage.textPrimary }}>
              {t('onboarding.skip')}
            </Typography>
          </Pressable>
        ) : (
          <View />
        )}
      </View>

      <View
        onLayout={handleControlsLayout}
        style={[styles.controls, { paddingBottom: insets.bottom + Spacing.four }]}
      >
        <PaginationDots count={slides.length} activeIndex={activeIndex} onPress={goToIndex} />

        {isLast ? (
          <Button
            label={buttonLabel}
            onPress={handleNext}
            size="large"
            fullWidth
          />
        ) : (
          <Pressable
            onPress={handleNext}
            accessibilityRole="button"
            accessibilityLabel={buttonLabel}
            style={({ pressed }) => [styles.continueButton, pressed && { opacity: Opacity.pressed }]}
          >
            <Typography preset="button" style={{ color: OnImage.textPrimary }}>
              {buttonLabel}
            </Typography>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  topBar: {
    position: 'absolute',
    left: Spacing.four,
    right: Spacing.four,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    gap: Spacing.four,
  },
  continueButton: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.three,
  },
});
