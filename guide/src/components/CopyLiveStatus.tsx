type CopyLiveStatusProps = {
  status: "idle" | "copied" | "failed";
};

/**
 * Always-mounted live region so copy success/failure is announced.
 */
export function CopyLiveStatus({ status }: CopyLiveStatusProps) {
  const message =
    status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "";

  return (
    <span className="sr-only" role="status" aria-live="polite">
      {message}
    </span>
  );
}
