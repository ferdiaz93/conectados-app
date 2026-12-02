import { Modal, Pressable, StyleSheet, View } from "react-native";

import { Button } from "@/components/atoms/button";
import { Typography } from "@/components/atoms/typography";
import { BorderRadius, Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

const RESULT_CARD_WIDTH = 319;
const RESULT_CARD_HEIGHT = 322;

const NOTICE_CARD_MAX_WIDTH = 360;
const NOTICE_BODY_LINE_HEIGHT = 20;

export type ResultDialogVariant = "result" | "notice";

export type ResultDialogProps = Readonly<{
  visible: boolean;
  title: string;
  body: string;
  ctaLabel: string;
  onCtaPress: () => void;
  onClose: () => void;
  /**
   * `'result'` (default) — card 319×322, `dialogTitle` / `dialogBody`, CTA 244×50.
   * `'notice'` — card que abraza el copy (`modalTitle` / `modalBody`), CTA al ancho del contenido.
   */
  variant?: ResultDialogVariant;
}>;

/** Dialog Figma de un CTA: compra (`result`) o aviso largo (`notice`). */
export function ResultDialog({
  visible,
  title,
  body,
  ctaLabel,
  onCtaPress,
  onClose,
  variant = "result",
}: ResultDialogProps) {
  const theme = useTheme();
  const isNotice = variant === "notice";

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        style={[
          styles.overlay,
          isNotice && styles.noticeOverlay,
          { backgroundColor: theme.overlay },
        ]}
        onPress={onClose}
      >
        <Pressable
          style={[
            isNotice ? styles.noticeCard : styles.resultCard,
            { backgroundColor: theme.background },
          ]}
          onPress={(event) => event.stopPropagation()}
        >
          <View style={isNotice ? styles.noticeCopy : styles.resultCopy}>
            <Typography
              preset={isNotice ? "modalTitle" : "dialogTitle"}
              color="textPrimary"
              align="center"
            >
              {title}
            </Typography>
            <Typography
              preset={isNotice ? "modalBody" : "dialogBody"}
              color="textPrimary"
              align="center"
              style={isNotice ? styles.noticeBody : undefined}
            >
              {body}
            </Typography>
          </View>
          <Button
            label={ctaLabel}
            onPress={onCtaPress}
            size="medium"
            fullWidth={isNotice}
            style={isNotice ? undefined : styles.resultButton}
          />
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
  },
  noticeOverlay: {
    paddingHorizontal: Spacing.five,
  },
  resultCard: {
    width: RESULT_CARD_WIDTH,
    height: RESULT_CARD_HEIGHT,
    borderRadius: BorderRadius.xl * 2,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.five + Spacing.three,
    paddingBottom: Spacing.five + Spacing.three,
    alignItems: "center",
    justifyContent: "space-between",
  },
  noticeCard: {
    width: "100%",
    maxWidth: NOTICE_CARD_MAX_WIDTH,
    borderRadius: BorderRadius.xl * 2,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.five,
    alignItems: "stretch",
    gap: Spacing.five,
  },
  resultCopy: {
    width: "100%",
    gap: Spacing.three,
  },
  noticeCopy: {
    width: "100%",
    gap: Spacing.four,
  },
  noticeBody: {
    lineHeight: NOTICE_BODY_LINE_HEIGHT,
  },
  resultButton: {
    alignSelf: "center",
  },
});
