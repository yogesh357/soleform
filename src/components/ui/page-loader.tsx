export function PageLoader({ label = "Loading SOLEFORM…" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className="flex min-h-[58dvh] w-full flex-col items-center justify-center px-4 py-16 sm:min-h-[62dvh]"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="font-display flex items-center gap-2.5 text-xl font-bold tracking-[-0.04em] text-ink sm:text-2xl">
          <span
            aria-hidden="true"
            className="animate-sf-loader-pulse inline-block h-3 w-3 rounded-[2px] bg-accent"
          />
          <span>SOLEFORM</span>
        </div>

        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-line sm:w-48">
          <div className="animate-sf-loader-bar h-full w-2/3 bg-ink" />
        </div>

        <p className="text-xs font-medium tracking-wide text-muted">{label}</p>
      </div>
    </div>
  );
}
