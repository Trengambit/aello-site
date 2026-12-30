export function StatusLine({ segments }: { segments: string[] }) {
  return (
    <p className="status-line">
      {segments.map((segment, i) => {
        const pct = Number(/(\d+)%/.exec(segment)?.[1] ?? 0);
        const tone = segment === "cache cold" ? "is-warn" : pct >= 90 ? "is-hot" : pct >= 70 ? "is-warn" : "";
        return (
          <span key={segment}>
            {i > 0 ? (
              <span className="status-sep" aria-hidden="true">
                ·
              </span>
            ) : null}
            <span className={tone || undefined}>{segment}</span>
          </span>
        );
      })}
    </p>
  );
}
