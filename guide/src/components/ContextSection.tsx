import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { AgentLabel } from "@/components/AgentLabel";
import { ClotheslineLeaf } from "@/components/ClotheslineLeaf";
import { LabeledField } from "@/components/LabeledField";
import type { SectionStatus } from "@/lib/section-status-ui";

export type ContextItem = {
  context: string;
  guidance: string;
  example: string;
};

type ContextSectionProps = {
  id?: string;
  intro: string;
  items: readonly ContextItem[];
  status?: SectionStatus;
};

/**
 * Language → By context leaf: clothesline intro + context rows in the
 * content column.
 */
export function ContextSection({
  id = "language-context",
  intro,
  items,
  status,
}: ContextSectionProps) {
  if (!intro && items.length === 0) return null;

  return (
    <ClotheslineLeaf
      id={id}
      title="By context"
      intro={intro || undefined}
      status={status}
      trailing={<AgentLabel />}
      className="audience-section context-section"
      headerContent={
        items.length > 0 ? (
          <VStack gap={8} role="list" aria-label="Tone by context">
            {items.map((item) => (
              <VStack
                key={item.context}
                gap={0}
                className="context-row"
                role="listitem"
              >
                <LabeledField label={item.context} labelType="label" gap={2}>
                  <VStack gap={2} className="context-content">
                    {item.guidance ? (
                      <Text
                        color="primary"
                        as="p"
                        display="block"
                        className="measure"
                      >
                        {item.guidance}
                      </Text>
                    ) : null}
                    {item.example ? (
                      <Text
                        color="secondary"
                        as="p"
                        display="block"
                        className="measure context-example"
                      >
                        “{item.example}”
                      </Text>
                    ) : null}
                  </VStack>
                </LabeledField>
              </VStack>
            ))}
          </VStack>
        ) : undefined
      }
    />
  );
}
