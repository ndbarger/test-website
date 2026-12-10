import { Logo } from "@/components/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-3">
          <Logo className="h-16 md:h-20" />
          <p className="text-sm text-muted-foreground">Premium mobile detailing · Powell, TN</p>
        </div>
        <p className="text-sm text-muted-foreground">
          Website by Xcelerate Platforms · Portfolio Demo
        </p>
      </div>
    </footer>
  );
}
