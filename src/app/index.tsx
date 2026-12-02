import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { StyleSheet, View, type LayoutChangeEvent } from "react-native";
import { ArrowPathIcon, ClockIcon } from "react-native-heroicons/outline";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/atoms/button";
import { Chip } from "@/components/atoms/chip";
import { IconButton } from "@/components/atoms/icon-button";
import { Typography } from "@/components/atoms/typography";
import { FilterChips } from "@/components/molecules/filter-chips";
import {
  CardAspectRatio,
  CardMaxWidth,
  Spacing,
} from "@/constants/theme";
import {
  buildDeck,
  CARD_TYPES,
  getCardTypeLabel,
  type CardType,
} from "@/data/cards";
import { useHistory } from "@/game/history-context";
import { useOrientation } from "@/game/orientation-context";

import { DeckStack } from "./components/deck-stack";

const ALL_KEY = "all";
// Lugar que ocupan las cartas apiladas que asoman por debajo.
const STACK_ROOM = Spacing.five;

type Filter = CardType | typeof ALL_KEY;

export default function GameScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { seen, markSeen } = useHistory();
  const { toggle: rotateApp } = useOrientation();
  const [filter, setFilter] = useState<Filter>(ALL_KEY);
  const [deck, setDeck] = useState(() => buildDeck());
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [area, setArea] = useState({ width: 0, height: 0 });

  const restart = (nextFilter: Filter) => {
    setDeck(buildDeck(nextFilter === ALL_KEY ? undefined : nextFilter));
    setIndex(0);
    setFlipped(false);
  };

  const selectFilter = (key: string) => {
    const nextFilter = key as Filter;
    setFilter(nextFilter);
    restart(nextFilter);
  };

  const handleSwiped = () => {
    setIndex((i) => i + 1);
    setFlipped(false);
  };

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setArea({ width, height });
  };

  const cardWidth = Math.min(
    area.width - Spacing.five * 2,
    CardMaxWidth,
    (area.height - STACK_ROOM) / CardAspectRatio,
  );
  const cardHeight = cardWidth * CardAspectRatio;
  const remaining = deck.slice(index);
  const isEmpty = remaining.length === 0;

  const handleFlipChange = (isFlipped: boolean) => {
    setFlipped(isFlipped);
    // Una carta cuenta como vista la primera vez que se da vuelta.
    if (isFlipped && remaining[0]) markSeen(remaining[0]);
  };

  // Un botón de cada lado del mazo: con el celu en el centro de la mesa,
  // cada jugador tiene uno cerca para girar la app hacia su lado.
  const rotateButton = (
    <IconButton
      icon={ArrowPathIcon}
      variant="outline"
      size={40}
      iconSize={20}
      onPress={rotateApp}
      accessibilityLabel={t("game.rotate")}
    />
  );

  const chips = [
    { key: ALL_KEY, label: t("game.all") },
    ...CARD_TYPES.map((type) => ({ key: type, label: getCardTypeLabel(type) })),
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.three }]}>
      <View style={styles.header}>
        <Typography preset="title3">{t("game.title")}</Typography>
        <View style={styles.headerRight}>
          {!isEmpty && (
            <Typography preset="footnoteStrong" color="textSecondary">
              {t("game.progress", { current: index + 1, total: deck.length })}
            </Typography>
          )}
          <Chip
            label={String(seen.length)}
            leftIcon={ClockIcon}
            variant="outline"
            onPress={() => router.push("/history")}
            accessibilityLabel={t("history.open", { count: seen.length })}
          />
        </View>
      </View>

      <FilterChips
        chips={chips}
        activeKey={filter}
        onSelect={selectFilter}
        variant="primary"
        style={styles.chips}
      />

      <View style={styles.rotateTop}>{rotateButton}</View>

      <View style={styles.deckArea} onLayout={handleLayout}>
        {isEmpty ? (
          <View style={styles.empty}>
            <Typography preset="title4" align="center">
              {t("game.emptyTitle")}
            </Typography>
            <Typography preset="bodyLight" color="textSecondary" align="center">
              {t("game.emptyBody")}
            </Typography>
            <Button label={t("game.reshuffle")} onPress={() => restart(filter)} />
          </View>
        ) : (
          cardWidth > 0 && (
            <DeckStack
              cards={remaining}
              width={cardWidth}
              height={cardHeight}
              onSwiped={handleSwiped}
              onFlipChange={handleFlipChange}
            />
          )
        )}
      </View>

      <View style={[styles.hint, { paddingBottom: insets.bottom + Spacing.three }]}>
        {rotateButton}
        {!isEmpty && (
          <Typography preset="footnote" color="textSecondary" align="center">
            {flipped ? t("game.swipeToNext") : t("game.tapToFlip")}
          </Typography>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.four,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
  },
  chips: {
    flexGrow: 0,
    marginTop: Spacing.two,
  },
  rotateTop: {
    alignItems: "center",
    marginTop: Spacing.three,
  },
  deckArea: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: {
    alignItems: "center",
    gap: Spacing.three,
    paddingHorizontal: Spacing.five,
  },
  hint: {
    alignItems: "center",
    gap: Spacing.two,
    paddingTop: Spacing.two,
    minHeight: Spacing.six,
  },
});
