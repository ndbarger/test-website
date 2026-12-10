const items = ["Interior Detailing", "Exterior Detailing", "Full Detail", "Mobile Service"];

export function ServiceStrip() {
  return (
    <div className="border-y border-border bg-card">
      <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 py-6 md:justify-between md:px-8">
        {items.map((item, i) => (
          <li
            key={item}
            className="flex items-center gap-8 font-display text-sm font-medium uppercase tracking-[0.2em] [font-stretch:115%]"
          >
            {i > 0 && <span aria-hidden="true" className="hidden size-1 rotate-45 bg-primary md:block" />}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
