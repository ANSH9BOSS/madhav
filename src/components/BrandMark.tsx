import { BRAND_MEDIA } from "@/assets/media";
import { BUSINESS_INFO } from "@/content/business";

export interface BrandMarkProps {
  readonly size?: "sm" | "md" | "lg";
  readonly showWordmark?: boolean;
  readonly className?: string;
}

const SIZE_MAP = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-14 w-14",
} as const;

export function BrandMark({
  size = "md",
  showWordmark = true,
  className = "",
}: BrandMarkProps) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-3.5 whitespace-nowrap ${className}`.trim()}>
      <img
        src={BRAND_MEDIA.logo.src}
        alt={BRAND_MEDIA.logo.alt}
        width={BRAND_MEDIA.logo.width}
        height={BRAND_MEDIA.logo.height}
        referrerPolicy="no-referrer"
        className={`${SIZE_MAP[size]} shrink-0 object-contain`}
      />
      {showWordmark && (
        <span className="font-sans text-base font-semibold tracking-tight text-ink">
          {BUSINESS_INFO.name}
        </span>
      )}
    </span>
  );
}
