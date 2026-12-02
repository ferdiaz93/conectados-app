import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { BorderRadius, CardColors, Fonts, Spacing } from "@/constants/theme";
import { getCardTypeLabel, type Card } from "@/data/cards";

type HistoryRowProps = Readonly<{
  card: Card;
  /** Orden en que salió (1 = la primera). */
  number: number;
}>;

/** Fila del historial: mini carta con la franja del color de su tipo. */
export function HistoryRow({ card, number }: HistoryRowProps) {
  const { gradient } = CardColors.types[card.type];
  const typeLabel = getCardTypeLabel(card.type);

  return (
    <View style={styles.row} accessible accessibilityLabel={`${number}. ${typeLabel}: ${card.question}`}>
      <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={styles.strip} />
      <View style={styles.content}>
        <View style={styles.meta}>
          <Text style={styles.type}>{typeLabel.toUpperCase()}</Text>
          <Text style={styles.number}>#{number}</Text>
        </View>
        <Text style={styles.question}>{card.question}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    backgroundColor: CardColors.paper,
    borderRadius: BorderRadius.large,
    overflow: "hidden",
  },
  strip: {
    width: Spacing.two,
  },
  content: {
    flex: 1,
    gap: Spacing.one,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  type: {
    fontFamily: Fonts.accentBold,
    fontSize: 10,
    letterSpacing: 1.2,
    color: CardColors.ink,
    opacity: 0.6,
  },
  number: {
    fontFamily: Fonts.accentMedium,
    fontSize: 11,
    color: CardColors.ink,
    opacity: 0.4,
  },
  question: {
    fontFamily: Fonts.bold,
    fontSize: 16,
    lineHeight: 21,
    color: CardColors.ink,
  },
});
