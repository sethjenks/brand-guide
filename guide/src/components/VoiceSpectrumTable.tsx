"use client";

import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";
import { useMediaQuery } from "@astryxdesign/core/hooks";
import type { VoiceSpectrumRow } from "@/lib/brand-types";
import { GUIDE_NARROW_QUERY } from "@/lib/guide-narrow";
import "@/styles/flourish/voice-spectrum.css";

type VoiceSpectrumTableProps = {
  rows: readonly VoiceSpectrumRow[];
};

const DESKTOP_VIEW_W = 720;
const NARROW_VIEW_W = 360;
const VIEW_H = 88;
const TRACK_Y = 28;
const LABEL_Y = 54;
const STEP_COUNT = 5;

function stepX(index: number, x0: number, x1: number): number {
  return x0 + (index / (STEP_COUNT - 1)) * (x1 - x0);
}

/** Soft-wrap a step label for SVG (prefer breaking on spaces). */
function wrapLabel(label: string): [string] | [string, string] {
  if (label.length <= 12) return [label];
  const mid = Math.ceil(label.length / 2);
  const spaceBefore = label.lastIndexOf(" ", mid);
  const spaceAfter = label.indexOf(" ", mid);
  let breakAt = -1;
  if (spaceBefore > 0 && spaceAfter > 0) {
    breakAt =
      mid - spaceBefore <= spaceAfter - mid ? spaceBefore : spaceAfter;
  } else if (spaceBefore > 0) {
    breakAt = spaceBefore;
  } else if (spaceAfter > 0) {
    breakAt = spaceAfter;
  }
  if (breakAt <= 0) return [label];
  return [label.slice(0, breakAt), label.slice(breakAt + 1)];
}

function SpectrumRowSvg({
  row,
  narrow,
}: {
  row: VoiceSpectrumRow;
  narrow: boolean;
}) {
  const viewWidth = narrow ? NARROW_VIEW_W : DESKTOP_VIEW_W;
  const x0 = narrow ? 28 : 56;
  const x1 = viewWidth - x0;
  const hasRange = row.end >= row.start && row.end >= 0;
  const tickXs = row.steps.map((_, i) => stepX(i, x0, x1));
  const span = (x1 - x0) / (STEP_COUNT - 1);
  const rangeLeft = hasRange ? tickXs[row.start]! - span * 0.32 : 0;
  const rangeRight = hasRange ? tickXs[row.end]! + span * 0.32 : 0;
  const rangeWidth = Math.max(rangeRight - rangeLeft, 10);
  const rangeLabel = hasRange
    ? row.start === row.end
      ? row.steps[row.start]
      : `${row.steps[row.start]} → ${row.steps[row.end]}`
    : null;

  return (
    <svg
      className="voice-spectrum-svg"
      viewBox={`0 0 ${viewWidth} ${VIEW_H}`}
      role="img"
      aria-label={
        rangeLabel
          ? `${row.label}: ${rangeLabel}`
          : `${row.label} voice spectrum`
      }
    >
      <line
        className="vs-track"
        x1={x0}
        y1={TRACK_Y}
        x2={x1}
        y2={TRACK_Y}
      />

      {hasRange ? (
        <rect
          className="vs-range"
          x={rangeLeft}
          y={TRACK_Y - 8}
          width={rangeWidth}
          height={16}
          rx={8}
          ry={8}
        />
      ) : null}

      {row.steps.map((step, index) => {
        const x = tickXs[index]!;
        const inRange =
          hasRange && index >= row.start && index <= row.end;
        const lines = wrapLabel(step);
        return (
          <g key={step}>
            <circle
              className={inRange ? "vs-tick is-active" : "vs-tick"}
              cx={x}
              cy={TRACK_Y}
              r={inRange ? 5.5 : 3.5}
            />
            <text
              className={inRange ? "vs-label is-active" : "vs-label"}
              x={x}
              y={LABEL_Y}
              textAnchor="middle"
            >
              {lines.map((line, lineIndex) => (
                <tspan
                  key={line}
                  x={x}
                  dy={lineIndex === 0 ? 0 : 13}
                >
                  {line}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function VoiceSpectrumTable({ rows }: VoiceSpectrumTableProps) {
  const isNarrow = useMediaQuery(GUIDE_NARROW_QUERY);
  if (!rows.length) return null;

  return (
    <VStack
      gap={4}
      width="100%"
      className="voice-spectrum"
      role="list"
      aria-label="Brand voice spectrum — highlighted range marks where this brand sits on each dimension"
    >
      {rows.map((row) => (
        <div className="voice-spectrum-row" role="listitem" key={row.id}>
          <Text
            as="p"
            type="label"
            weight="bold"
            color="primary"
            display="block"
            className="voice-spectrum-dim"
            style={{
              background: "var(--color-background-inverted)",
              color: "var(--color-background-surface)",
              borderRadius: "var(--radius-inner)",
            }}
          >
            {row.label}
          </Text>
          <SpectrumRowSvg row={row} narrow={isNarrow} />
        </div>
      ))}
    </VStack>
  );
}
