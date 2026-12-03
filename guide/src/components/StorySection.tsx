import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { ClotheslineLeaf } from "@/components/ClotheslineLeaf";
import { LabeledField } from "@/components/LabeledField";
import type { SectionStatus } from "@/lib/section-status-ui";

type StoryLength = {
  label: string;
  body: string;
};

type StorySectionProps = {
  id?: string;
  intro: string;
  long: string;
  medium: string;
  short: string;
  status?: SectionStatus;
};

/**
 * Language → Story leaf: clothesline intro + Long / Medium / Short in the
 * content column.
 */
export function StorySection({
  id = "language-story",
  intro,
  long,
  medium,
  short,
  status,
}: StorySectionProps) {
  const lengths: StoryLength[] = [
    { label: "Long", body: long },
    { label: "Medium", body: medium },
    { label: "Short", body: short },
  ].filter((row) => row.body);

  if (!intro && lengths.length === 0) return null;

  return (
    <ClotheslineLeaf
      id={id}
      title="Story"
      intro={intro || undefined}
      status={status}
      className="audience-section story-section"
      headerContent={
        lengths.length > 0 ? (
          <VStack gap={8} role="list" aria-label="Story lengths">
            {lengths.map((row) => (
              <VStack
                key={row.label}
                gap={0}
                className="story-row"
                role="listitem"
              >
                <LabeledField label={row.label} labelType="label" gap={3}>
                  <Text
                    color="primary"
                    as="p"
                    display="block"
                    className="measure story-body"
                  >
                    {row.body}
                  </Text>
                </LabeledField>
              </VStack>
            ))}
          </VStack>
        ) : undefined
      }
    />
  );
}
