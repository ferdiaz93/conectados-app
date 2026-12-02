import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import type { Card } from "@/data/cards";

/**
 * Historial de cartas vistas: una carta entra la primera vez que se da
 * vuelta. Se guarda en el dispositivo (AsyncStorage; localStorage en web),
 * así que sobrevive a cerrar la app, a cambiar de filtro y a volver a mezclar.
 *
 * Se guarda la carta completa (tipo + pregunta), no solo el id, para que el
 * historial siga mostrando lo que salió aunque después se edite `cards.json`.
 */

const STORAGE_KEY = "conectados.history.v1";

type HistoryContextValue = {
  /** Más reciente primero, sin repetidos. */
  seen: Card[];
  markSeen: (card: Card) => void;
  clear: () => void;
};

const HistoryContext = createContext<HistoryContextValue | null>(null);

function isCard(value: unknown): value is Card {
  const card = value as Card;
  return (
    typeof card === "object" &&
    card !== null &&
    typeof card.id === "string" &&
    typeof card.type === "string" &&
    typeof card.question === "string"
  );
}

async function loadHistory(): Promise<Card[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isCard) : [];
  } catch {
    // Datos corruptos o storage no disponible: arrancamos vacío.
    return [];
  }
}

/** Une dos listas manteniendo el orden de `first` y sin ids repetidos. */
function mergeUnique(first: Card[], second: Card[]): Card[] {
  const ids = new Set(first.map((c) => c.id));
  return [...first, ...second.filter((c) => !ids.has(c.id))];
}

export function HistoryProvider({ children }: { children: React.ReactNode }) {
  const [seen, setSeen] = useState<Card[]>([]);
  const loaded = useRef(false);

  useEffect(() => {
    loadHistory().then((stored) => {
      // Si se dio vuelta alguna carta antes de terminar de cargar, va primero.
      setSeen((current) => mergeUnique(current, stored));
      loaded.current = true;
    });
  }, []);

  useEffect(() => {
    // No pisar lo guardado con la lista vacía inicial.
    if (!loaded.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seen)).catch(() => {
      // Si no se puede guardar, el historial sigue funcionando en memoria.
    });
  }, [seen]);

  const markSeen = useCallback((card: Card) => {
    setSeen((prev) => {
      if (prev[0]?.id === card.id) return prev;
      // Si la carta ya salió antes (otra mezcla), sube al principio.
      return [card, ...prev.filter((c) => c.id !== card.id)];
    });
  }, []);

  const clear = useCallback(() => setSeen([]), []);

  const value = useMemo(() => ({ seen, markSeen, clear }), [seen, markSeen, clear]);

  return <HistoryContext.Provider value={value}>{children}</HistoryContext.Provider>;
}

export function useHistory() {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error("useHistory must be used within HistoryProvider");
  }
  return context;
}
