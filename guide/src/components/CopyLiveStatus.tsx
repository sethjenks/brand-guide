type CopyLiveStatusProps = {
  status: "idle" | "copied" | "failed";
};

/**
 * Always-mounted live region so copy success/failure is announced and visible.
 * Min-width matches the longest message so the icon row does not shift.
 */
export function CopyLiveStatus({ status }: CopyLiveStatusProps) {
  const message =
    status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "";

  return (
    <span className="copy-live-status" role="status" aria-live="polite">
      {message}
    </span>
  );
}
