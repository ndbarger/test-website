export function Logo() {
  return (
    <span className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center border border-primary font-display text-sm font-bold tracking-tight text-primary [font-stretch:120%]"
      >
        PP
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] [font-stretch:115%]">
          Powell Premium
        </span>
        <span className="mt-1 text-[0.65rem] uppercase tracking-[0.42em] text-muted-foreground">
          Detailing
        </span>
      </span>
    </span>
  );
}
