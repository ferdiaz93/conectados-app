import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  type SharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

import { BorderRadius, CardColors } from "@/constants/theme";
import { getCardTypeLabel, type Card } from "@/data/cards";
import { useOrientation } from "@/game/orientation-context";

import { CardBack, CardFront } from "./card-faces";

type DeckStackProps = Readonly<{
  /** Cartas que quedan, la primera es la de arriba. */
  cards: Card[];
  /** Tamaño de una carta; el contenedor suma lugar para las de abajo. */
  width: number;
  height: number;
  onSwiped: () => void;
  onFlipChange: (flipped: boolean) => void;
}>;

const VISIBLE_UNDER = 2;
const STACK_OFFSET = 12;
const STACK_SCALE_STEP = 0.05;
const FLIP_DURATION = 450;

export function DeckStack({ cards, width, height, onSwiped, onFlipChange }: DeckStackProps) {
  // 0 → la carta de arriba en reposo; 1 → a punto de salir del mazo.
  const swipeProgress = useSharedValue(0);
  const [top, ...rest] = cards;
  const under = rest.slice(0, VISIBLE_UNDER);

  const handleSwiped = () => {
    swipeProgress.value = 0;
    onSwiped();
  };

  return (
    <View style={{ width, height: height + STACK_OFFSET * VISIBLE_UNDER }}>
      {under
        .map((card, i) => (
          <UnderCard
            key={card.id}
            card={card}
            position={i + 1}
            width={width}
            height={height}
            progress={swipeProgress}
          />
        ))
        .reverse()}
      {top && (
        <TopCard
          key={top.id}
          card={top}
          width={width}
          height={height}
          progress={swipeProgress}
          onSwiped={handleSwiped}
          onFlipChange={onFlipChange}
        />
      )}
    </View>
  );
}

type UnderCardProps = Readonly<{
  card: Card;
  position: number;
  width: number;
  height: number;
  progress: SharedValue<number>;
}>;

function UnderCard({ card, position, width, height, progress }: UnderCardProps) {
  // Mientras se desliza la de arriba, las de abajo suben un lugar.
  const style = useAnimatedStyle(() => {
    const p = position - progress.value;
    return {
      transform: [
        // La escala achica desde el centro: se compensa para que asome el borde.
        { translateY: p * (STACK_OFFSET + (height * STACK_SCALE_STEP) / 2) },
        { scale: 1 - p * STACK_SCALE_STEP },
      ],
    };
  });

  return (
    <Animated.View style={[styles.card, { width, height }, styles.passive, style]}>
      <CardBack type={card.type} width={width} />
    </Animated.View>
  );
}

type TopCardProps = Readonly<{
  card: Card;
  width: number;
  height: number;
  progress: SharedValue<number>;
  onSwiped: () => void;
  onFlipChange: (flipped: boolean) => void;
}>;

function TopCard({ card, width, height, progress, onSwiped, onFlipChange }: TopCardProps) {
  const { t } = useTranslation();
  const { gestureSign } = useOrientation();
  const [flipped, setFlipped] = useState(false);
  const rotation = useSharedValue(0);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const threshold = width * 0.35;
  const exitDistance = width * 1.6;

  const toggleFlip = () => {
    const next = !flipped;
    setFlipped(next);
    onFlipChange(next);
    rotation.value = withTiming(next ? 180 : 0, { duration: FLIP_DURATION });
  };

  const tap = Gesture.Tap().runOnJS(true).onEnd(toggleFlip);

  const pan = Gesture.Pan()
    .activeOffsetX([-12, 12])
    .onUpdate((e) => {
      // Con la app girada, el gesto llega en coordenadas de la pantalla física.
      translateX.value = e.translationX * gestureSign;
      translateY.value = e.translationY * gestureSign * 0.2;
      progress.value = Math.min(Math.abs(e.translationX) / threshold, 1);
    })
    .onEnd((e) => {
      const shouldExit =
        Math.abs(e.translationX) > threshold || Math.abs(e.velocityX) > 800;
      if (shouldExit) {
        const direction = Math.sign(e.translationX || e.velocityX) * gestureSign;
        progress.value = withTiming(1, { duration: 220 });
        translateX.value = withTiming(direction * exitDistance, { duration: 220 }, (finished) => {
          if (finished) scheduleOnRN(onSwiped);
        });
      } else {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
        progress.value = withSpring(0);
      }
    });

  const gesture = Gesture.Race(pan, tap);

  const moveStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${interpolate(translateX.value, [-width, width], [-14, 14])}deg` },
    ],
  }));

  // Dos caras rotando en Y; la opacidad cubre plataformas donde
  // backfaceVisibility no alcanza (web, algunos Android).
  const backStyle = useAnimatedStyle(() => ({
    opacity: rotation.value < 90 ? 1 : 0,
    transform: [{ perspective: 1200 }, { rotateY: `${rotation.value}deg` }],
  }));
  const frontStyle = useAnimatedStyle(() => ({
    opacity: rotation.value >= 90 ? 1 : 0,
    transform: [{ perspective: 1200 }, { rotateY: `${rotation.value - 180}deg` }],
  }));

  const typeLabel = getCardTypeLabel(card.type);

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[styles.card, { width, height }, styles.shadow, moveStyle]}
        accessible
        accessibilityRole="button"
        accessibilityLabel={
          flipped
            ? t("game.cardFrontLabel", { type: typeLabel, question: card.question })
            : t("game.cardBackLabel", { type: typeLabel })
        }
        accessibilityActions={[{ name: "activate" }, { name: "increment", label: t("game.swipeToNext") }]}
        onAccessibilityAction={(e) => {
          if (e.nativeEvent.actionName === "activate") toggleFlip();
          else onSwiped();
        }}
      >
        <Animated.View style={[styles.face, backStyle]}>
          <CardBack type={card.type} width={width} />
        </Animated.View>
        <Animated.View style={[styles.face, frontStyle]}>
          <CardFront type={card.type} width={width} question={card.question} />
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    position: "absolute",
    top: 0,
    left: 0,
    borderRadius: BorderRadius.xl,
  },
  passive: {
    pointerEvents: "none",
  },
  face: {
    ...StyleSheet.absoluteFillObject,
    backfaceVisibility: "hidden",
  },
  shadow: {
    shadowColor: CardColors.ink,
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
});
