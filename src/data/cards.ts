import cardsJson from "./cards.json";

/**
 * Las preguntas viven en `cards.json` (agrupadas por tipo) para poder
 * editarlas sin tocar código. Este módulo las tipa y arma el mazo.
 */

export type CardType = keyof typeof cardsJson;

export type Card = {
  /** Estable entre sesiones: `<tipo>-<índice en el JSON>`. */
  id: string;
  type: CardType;
  question: string;
};

export const CARD_TYPES = Object.keys(cardsJson) as CardType[];

export function getCardTypeLabel(type: CardType): string {
  return cardsJson[type].label;
}

export const ALL_CARDS: Card[] = CARD_TYPES.flatMap((type) =>
  cardsJson[type].questions.map((question, index) => ({
    id: `${type}-${index}`,
    type,
    question,
  })),
);

/** Fisher–Yates: devuelve una copia mezclada, no muta el original. */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Mazo mezclado; con `type` filtra a un solo tipo de carta. */
export function buildDeck(type?: CardType): Card[] {
  const cards = type ? ALL_CARDS.filter((card) => card.type === type) : ALL_CARDS;
  return shuffle(cards);
}
