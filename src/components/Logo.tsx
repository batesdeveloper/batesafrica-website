type MarkProps = {
  size?: number;
  tile?: string;
  glyph?: string;
  dot?: string;
  className?: string;
  title?: string;
};

/** The Bates mark: rounded tile, B with rising arrow, gold dot. */
export function Mark({
  size = 36,
  tile = "var(--color-forest)",
  glyph = "#FFFFFF",
  dot = "var(--color-gold)",
  className,
  title,
}: MarkProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect x="10" y="10" width="380" height="380" rx="92" fill={tile} />
      <circle cx="86" cy="104" r="20" fill={dot} />
      <path
        fill={glyph}
        d="M138 78 H252 Q312 78 312 134 Q312 168 284 182 L246 190 Q268 172 268 146 Q268 124 246 124 H138 Z"
      />
      <path
        fill={glyph}
        d="M92 336 C112 262 182 214 296 196 L288 176 L352 188 L322 246 L312 226 C222 240 152 270 116 336 Z"
      />
      <path
        fill={glyph}
        d="M150 336 C176 300 228 282 300 268 Q312 280 312 296 Q312 336 262 336 Z"
      />
    </svg>
  );
}

/** Mark + wordmark lockup. `tone="dark"` is for dark backgrounds. */
export function Logo({ tone = "light", size = 34 }: { tone?: "light" | "dark"; size?: number }) {
  const onDark = tone === "dark";
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark size={size} tile={onDark ? "var(--color-growth)" : "var(--color-forest)"} />
      <span
        className={`text-[1.65rem] leading-none font-extrabold tracking-[-0.03em] ${onDark ? "text-white" : "text-forest"}`}
      >
        Bates
      </span>
    </span>
  );
}
