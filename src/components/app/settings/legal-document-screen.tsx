import { StyleSheet } from "react-native";

import { SafeScrollView } from "@/components/atoms/safe-scroll-view";
import { Typography } from "@/components/atoms/typography";
import { Spacing } from "@/constants/theme";

type LegalDocumentScreenProps = {
  body: string;
};

export function LegalDocumentScreen({ body }: LegalDocumentScreenProps) {
  const paragraphs = body.split("\n\n").filter((paragraph) => paragraph.length > 0);

  return (
    <SafeScrollView includeTopSafeArea={false} contentContainerStyle={styles.content}>
      {paragraphs.map((paragraph, index) => (
        <Typography key={`${index}-${paragraph.slice(0, 24)}`} preset="documentBody">
          {paragraph}
        </Typography>
      ))}
    </SafeScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.four,
  },
});
