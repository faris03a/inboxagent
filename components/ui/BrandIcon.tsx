import { BRANDS, type BrandKey } from "@/lib/brands";

export default function BrandIcon({
  brand,
  size = 16,
  color = "brand",
  className,
}: {
  brand: BrandKey;
  size?: number;
  /** "brand" = official color, "current" = inherit text color */
  color?: "brand" | "current";
  className?: string;
}) {
  const b = BRANDS[brand];
  return (
    <svg
      role="img"
      aria-label={b.title}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill={color === "brand" ? b.hex : "currentColor"}
    >
      <path d={b.path} />
    </svg>
  );
}
