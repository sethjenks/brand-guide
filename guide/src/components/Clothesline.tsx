"use client";

import { Divider } from "@astryxdesign/core/Divider";
import { Grid, GridSpan } from "@astryxdesign/core/Grid";
import { HStack } from "@astryxdesign/core/HStack";
import { StackItem } from "@astryxdesign/core/Stack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import type { CSSProperties, ElementType, ReactNode } from "react";
import { GUIDE_NARROW_QUERY } from "@/lib/guide-narrow";

type ClotheslineProps = {
  /** Left-column title (string → bold Text; or pass a Heading). */
  title: ReactNode;
  /** Right-column content (intro, detail, stacked blocks). */
  children?: ReactNode;
  /** Optional trailing action (e.g. Download), right-aligned in the content row. */
  action?: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
  /** Strong top rule. Create’s empty state turns this off. */
  showDivider?: boolean;
  tabIndex?: number;
  "aria-labelledby"?: string;
  "aria-label"?: string;
};

/**
 * Clothesline leaf: strong top rule, title left, content block on the right,
 * optional action trailing the content row.
 */
export function Clothesline({
  title,
  children,
  action,
  id,
  className,
  style,
  as = "div",
  showDivider = true,
  tabIndex,
  "aria-labelledby": ariaLabelledBy,
  "aria-label": ariaLabel,
}: ClotheslineProps) {
  const isNarrow = useMediaQuery(GUIDE_NARROW_QUERY);
  const titleNode =
    typeof title === "string" ? (
      <Text
        type="label"
        weight="semibold"
        color="primary"
        display="block"
        className="clothesline-title"
      >
        {title}
      </Text>
    ) : (
      title
    );

  const content =
    action != null ? (
      <HStack
        gap={4}
        vAlign="center"
        hAlign="between"
        width="100%"
        className="clothesline-content-row"
      >
        <StackItem size="fill">{children}</StackItem>
        <VStack gap={0} className="clothesline-action-slot">
          {action}
        </VStack>
      </HStack>
    ) : (
      children
    );
  const layout = isNarrow ? (
    <VStack gap={4} width="100%" align="stretch">
      <VStack gap={0} className="clothesline-title-slot">
        {titleNode}
      </VStack>
      {content}
    </VStack>
  ) : (
    <Grid
      columns={3}
      gap={4}
      columnGap={6}
      align={action != null ? "center" : "start"}
    >
      <VStack gap={0} className="clothesline-title-slot">
        {titleNode}
      </VStack>
      <GridSpan columns={2}>{content}</GridSpan>
    </Grid>
  );

  return (
    <VStack
      as={as}
      id={id}
      gap={4}
      width="100%"
      className={["clothesline", className].filter(Boolean).join(" ")}
      style={style}
      tabIndex={tabIndex ?? (id ? -1 : undefined)}
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
    >
      {showDivider ? <Divider variant="strong" /> : null}
      {layout}
    </VStack>
  );
}
