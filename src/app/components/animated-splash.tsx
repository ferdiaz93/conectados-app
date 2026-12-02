import { Image } from "expo-image";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";

import { Typography } from "@/components/atoms/typography";
import { BorderRadius, Colors, Spacing } from "@/constants/theme";

type AnimatedSplashProps = Readonly<{
  appReady: boolean;
  onFinish: () => void;
}>;

const TICK_MS = 5;
const INCREMENT = 1.8;
const HOLD_AT = 90;
const FINISH_INCREMENT = 4;

export function AnimatedSplash({ appReady, onFinish }: AnimatedSplashProps) {
  const { t } = useTranslation();
  const [percent, setPercent] = useState(0);
  const finishedRef = useRef(false);
  const appReadyRef = useRef(appReady);
  const onFinishRef = useRef(onFinish);
  appReadyRef.current = appReady;
  onFinishRef.current = onFinish;

  useEffect(() => {
    const id = setInterval(() => {
      if (finishedRef.current) {
        clearInterval(id);
        return;
      }

      setPercent((current) => {
        const ready = appReadyRef.current;
        const target = ready ? 100 : HOLD_AT;
        const step = ready && current >= HOLD_AT ? FINISH_INCREMENT : INCREMENT;
        return Math.min(target, current + step);
      });
    }, TICK_MS);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (percent < 100 || !appReady || finishedRef.current) return;
    finishedRef.current = true;
    onFinishRef.current();
  }, [percent, appReady]);

  const displayPercent = Math.floor(percent);

  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/logo.png")}
        style={styles.logo}
        contentFit="contain"
        accessibilityLabel={t("login.logoAccessibilityLabel")}
      />
      <View style={styles.progressSection}>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${displayPercent}%` }]} />
        </View>
        <Typography variant="bodySmall" weight="medium" style={styles.percent}>
          {`${displayPercent}%`}
        </Typography>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.five,
  },
  logo: {
    width: 180,
    height: 200,
  },
  progressSection: {
    width: "100%",
    maxWidth: 220,
    marginTop: Spacing.five,
    gap: Spacing.two,
    alignItems: "center",
  },
  track: {
    width: "100%",
    height: Spacing.two,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.light.surfaceRaised,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.light.primary,
  },
  percent: {
    color: Colors.light.textPrimary,
  },
});
