import { Modal, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

import { Button } from "@/components/atoms/button";
import { Typography } from "@/components/atoms/typography";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const CARD_WIDTH = 319;
const TITLE_WIDTH = 245;
const CTA_WIDTH = 244;
const TITLE_TO_ACTIONS_GAP = 50;
const ACTIONS_GAP = 19;

export type ConfirmDialogProps = Readonly<{
  visible: boolean;
  title: string;
  warning?: string;
  confirmLabel: string;
  cancelLabel: string;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** Extra style for the centered card (e.g. a transform). */
  cardStyle?: StyleProp<ViewStyle>;
}>;

/** Card centrada confirmar / cancelar (Ajustes, salir de un flujo, borrar). */
export function ConfirmDialog({
  visible,
  title,
  warning,
  confirmLabel,
  cancelLabel,
  loading = false,
  onConfirm,
  onCancel,
  cardStyle,
}: ConfirmDialogProps) {
  const theme = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <Pressable
        style={[styles.overlay, { backgroundColor: theme.overlay }]}
        onPress={onCancel}
      >
        <Pressable
          style={[styles.card, { backgroundColor: theme.background }, cardStyle]}
          onPress={(event) => event.stopPropagation()}
        >
          <View style={styles.copy}>
            <Typography preset="confirmTitle" color="textPrimary" align="center">
              {title}
            </Typography>
            {warning ? (
              <Typography
                preset="modalBody"
                color="textSecondary"
                align="center"
              >
                {warning}
              </Typography>
            ) : null}
          </View>
          <View style={styles.actions}>
            <Button
              label={confirmLabel}
              variant="primary"
              size="medium"
              fullWidth
              loading={loading}
              onPress={onConfirm}
            />
            <Button
              label={cancelLabel}
              variant="secondary"
              size="medium"
              fullWidth
              disabled={loading}
              onPress={onCancel}
            />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.four,
  },
  card: {
    width: CARD_WIDTH,
    maxWidth: "100%",
    borderRadius: BorderRadius.xl * 2,
    paddingHorizontal: (CARD_WIDTH - CTA_WIDTH) / 2,
    paddingVertical: Spacing.five,
    alignItems: "center",
    gap: TITLE_TO_ACTIONS_GAP,
  },
  copy: {
    width: TITLE_WIDTH,
    maxWidth: "100%",
    gap: Spacing.three,
  },
  actions: {
    width: CTA_WIDTH,
    maxWidth: "100%",
    gap: ACTIONS_GAP,
  },
});
