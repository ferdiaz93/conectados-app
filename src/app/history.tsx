import { Stack } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/atoms/button";
import { Typography } from "@/components/atoms/typography";
import { ConfirmDialog } from "@/components/organisms/confirm-dialog";
import { stackScreenHeaderOptions } from "@/components/organisms/navigation/stack-screen-header";
import { Spacing } from "@/constants/theme";
import { useHistory } from "@/game/history-context";
import { useOrientation } from "@/game/orientation-context";

import { HistoryRow } from "./components/history-row";

export default function HistoryScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { seen, clear } = useHistory();
  const { modalRotation } = useOrientation();
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleClear = () => {
    clear();
    setConfirmVisible(false);
  };

  return (
    <>
      <Stack.Screen
        options={{
          ...stackScreenHeaderOptions,
          title: t("history.title"),
          headerRight: () =>
            seen.length > 0 ? (
              <Button
                label={t("history.clear")}
                variant="ghost"
                size="small"
                onPress={() => setConfirmVisible(true)}
              />
            ) : null,
        }}
      />

      <FlatList
        data={seen}
        keyExtractor={(card) => card.id}
        renderItem={({ item, index }) => (
          <HistoryRow card={item} number={seen.length - index} />
        )}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: insets.bottom + Spacing.four },
          seen.length === 0 && styles.emptyList,
        ]}
        ListHeaderComponent={
          seen.length > 0 ? (
            <Typography preset="footnote" color="textSecondary">
              {t("history.subtitle", { count: seen.length })}
            </Typography>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Typography preset="title4" align="center">
              {t("history.emptyTitle")}
            </Typography>
            <Typography preset="bodyLight" color="textSecondary" align="center">
              {t("history.emptyBody")}
            </Typography>
          </View>
        }
      />

      <ConfirmDialog
        visible={confirmVisible}
        title={t("history.clearConfirmTitle")}
        confirmLabel={t("history.clear")}
        cancelLabel={t("common.cancel")}
        onConfirm={handleClear}
        onCancel={() => setConfirmVisible(false)}
        cardStyle={modalRotation}
      />
    </>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.two,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
  },
  empty: {
    alignItems: "center",
    gap: Spacing.two,
    paddingHorizontal: Spacing.five,
  },
});
