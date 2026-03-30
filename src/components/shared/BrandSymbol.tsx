import Image from "next/image";

interface BrandSymbolProps {
  className?: string;
  iconClassName?: string;
}

export function BrandSymbol({
  className = "",
  iconClassName = "",
}: BrandSymbolProps) {
  return (
    <span
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary)] text-white ${className}`.trim()}
    >
      <Image
        alt=""
        aria-hidden="true"
        className={`h-7 w-auto object-contain ${iconClassName}`.trim()}
        height={31}
        src="/brand/icon-logo.svg"
        width={18}
      />
    </span>
  );
}
