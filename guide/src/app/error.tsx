"use client";

import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";

export default function GuideError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <VStack
      as="main"
      id="main"
      gap={4}
      padding={8}
      align="start"
      className="measure"
    >
      <Heading level={1}>The guide failed to load</Heading>
      <Text as="p" type="body" color="secondary" display="block">
        Try again, or go back to the start of the guide.
      </Text>
      <Button
        type="button"
        variant="primary"
        label="Try again"
        clickAction={reset}
      />
    </VStack>
  );
}
