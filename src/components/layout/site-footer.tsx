export function SiteFooter() {
  return (
    <footer className="mt-auto w-full border-t border-line bg-canvas pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-[1360px] flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-2 text-xs text-muted">
          <span className="font-display font-semibold tracking-tight text-ink">
            SOLEFORM
          </span>
          <span aria-hidden="true">·</span>
          <span>Make Your Move.</span>
        </div>
        <p className="text-xs font-medium text-ink">
          Made with <span aria-label="love">❤️</span> by Yogesh Dhakane
        </p>
      </div>
    </footer>
  );
}
