import { describe, expect, it } from "vitest";
import { splitList } from "@/lib/split-list";

describe("splitList", () => {
  it("splits middot-separated values", () => {
    expect(splitList("Direct · Calm · Specific")).toEqual([
      "Direct",
      "Calm",
      "Specific",
    ]);
  });

  it("splits comma-separated values", () => {
    expect(splitList("Direct, Calm, Specific")).toEqual([
      "Direct",
      "Calm",
      "Specific",
    ]);
  });

  it("splits newline lists and removes list markers", () => {
    expect(splitList("- Direct\n* Calm\nSpecific")).toEqual([
      "Direct",
      "Calm",
      "Specific",
    ]);
  });

  it.each([undefined, null, "", "   "])(
    "returns an empty list for empty input: %s",
    (input) => {
      expect(splitList(input)).toEqual([]);
    },
  );
});
