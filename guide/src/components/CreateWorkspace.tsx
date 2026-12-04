import { Heading } from "@astryxdesign/core/Heading";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import Link from "next/link";
import { Clothesline } from "@/components/Clothesline";
import { sectionLeafStyle } from "@/lib/section-leaf";

type CreateWorkspaceProps = {
  brandName: string;
};

/**
 * Empty Create workspace until the first generation tools are named.
 * Clothesline (not EmptyMedia) — this is a product surface, not a missing specimen.
 */
export function CreateWorkspace({ brandName }: CreateWorkspaceProps) {
  return (
    <Clothesline
      as="section"
      id="studio-overview"
      title="Overview"
      tabIndex={-1}
      showDivider={false}
      style={sectionLeafStyle}
    >
      <VStack gap={3} width="100%" align="start">
        <Heading level={3} className="create-empty-title">
          Nothing on the canvas yet
        </Heading>
        <Text
          as="p"
          type="body"
          color="secondary"
          display="block"
          className="measure"
        >
          Create will make social, ads, decks, and more from {brandName}.
          Tools land here next.
        </Text>
        <Link href="/" className="guide-text-hit">
          Back to the guide
        </Link>
      </VStack>
    </Clothesline>
  );
}
