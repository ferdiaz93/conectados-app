import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";

import { BorderRadius, CardColors, Fonts, Spacing } from "@/constants/theme";
import { getCardTypeLabel, type CardType } from "@/data/cards";

import { CardIllustration } from "./card-illustration";

type FaceProps = Readonly<{
  type: CardType;
  width: number;
}>;

/** Diseño de referencia de 300px de ancho; todo escala con el ancho real. */
const scaleFor = (width: number) => width / 300;

export function CardBack({ type, width }: FaceProps) {
  const s = scaleFor(width);
  const { gradient } = CardColors.types[type];

  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0.9, y: 0 }}
      end={{ x: 0.1, y: 1 }}
      style={styles.face}
    >
      <View style={styles.illustration}>
        <CardIllustration type={type} size={width * 0.72} />
      </View>
      <Text
        style={[
          styles.typeLabel,
          { fontSize: 15 * s, letterSpacing: 1.6 * s, marginBottom: 34 * s },
        ]}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {getCardTypeLabel(type).toUpperCase()}
      </Text>
    </LinearGradient>
  );
}

export function CardFront({
  type,
  width,
  question,
}: FaceProps & { question: string }) {
  const s = scaleFor(width);
  const { accent } = CardColors.types[type];

  return (
    <View style={[styles.face, styles.front, { padding: 28 * s }]}>
      <Text style={[styles.brand, { fontSize: 14 * s, letterSpacing: 1.4 * s }]}>
        CONECTADOS
      </Text>
      <View style={styles.questionWrap}>
        <Text
          style={[styles.question, { fontSize: 22 * s, lineHeight: 29 * s }]}
          adjustsFontSizeToFit
          minimumFontScale={0.7}
        >
          {question}
        </Text>
      </View>
      <View style={styles.footer}>
        <View
          style={[
            styles.dot,
            { width: 8 * s, height: 8 * s, backgroundColor: accent },
          ]}
        />
        <Text style={[styles.footerLabel, { fontSize: 11 * s, letterSpacing: 1.2 * s }]}>
          {getCardTypeLabel(type).toUpperCase()}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  face: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
    alignItems: "center",
  },
  illustration: {
    flex: 1,
    justifyContent: "center",
  },
  typeLabel: {
    fontFamily: Fonts.accentBold,
    color: CardColors.ink,
    paddingHorizontal: Spacing.three,
  },
  front: {
    backgroundColor: CardColors.paper,
  },
  brand: {
    fontFamily: Fonts.accentBold,
    color: CardColors.ink,
  },
  questionWrap: {
    flex: 1,
    justifyContent: "center",
  },
  question: {
    fontFamily: Fonts.bold,
    color: CardColors.ink,
    textAlign: "center",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.two,
  },
  dot: {
    borderRadius: BorderRadius.full,
  },
  footerLabel: {
    fontFamily: Fonts.accentMedium,
    color: CardColors.ink,
    opacity: 0.6,
  },
});
