import Image from "next/image";

export function Logo({ className = "h-12 md:h-14" }: { className?: string }) {
  return (
    <Image
      src="/images/logo.png"
      alt="Powell Premium Detailing"
      width={1146}
      height={318}
      priority
      className={`w-auto ${className}`}
    />
  );
}
