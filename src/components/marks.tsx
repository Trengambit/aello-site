// The 8thFloorHQ mark: one continuous, crossing lemniscate — an 8 with no end.
// Path unchanged from the brand's design system.
export const MARK_PATH =
  "M16 8C18.4 3.6 22 2 25 2C28.6 2 30.5 4.8 30.5 8C30.5 11.2 28.6 14 25 14C22 14 18.4 12.4 16 8C13.6 3.6 10 2 7 2C3.4 2 1.5 4.8 1.5 8C1.5 11.2 3.4 14 7 14C10 14 13.6 12.4 16 8Z";

type InfinityMarkProps = {
  className?: string;
  strokeWidth?: number;
  /** A brighter segment that can travel along the path; purely decorative. */
  trace?: boolean;
  title?: string;
};

export function InfinityMark({ className, strokeWidth = 1.6, trace = false, title }: InfinityMarkProps) {
  return (
    <svg
      viewBox="0 0 32 16"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path
        className="infinity-path"
        d={MARK_PATH}
        pathLength={100}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {trace ? (
        <path
          className="infinity-trace"
          d={MARK_PATH}
          pathLength={100}
          stroke="currentColor"
          strokeWidth={strokeWidth * 0.42}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : null}
    </svg>
  );
}

/** The aello lockup: the family mark and the product name. Give its link an accessible name. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`.trim()} aria-hidden="true">
      <InfinityMark className="wordmark-mark" strokeWidth={1.75} />
      <span className="wordmark-text">aello</span>
    </span>
  );
}
