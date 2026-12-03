import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import Link from "next/link";

export default function NotFound() {
  return (
    <VStack
      as="main"
      id="main"
      gap={4}
      padding={8}
      align="start"
      className="measure"
    >
      <Heading level={1}>This page isn’t in the guide</Heading>
      <Text as="p" type="body" color="secondary" display="block">
        The URL doesn’t match a Define or Create page.
      </Text>
      <Link href="/" className="guide-text-hit">
        Back to the guide
      </Link>
    </VStack>
  );
}
