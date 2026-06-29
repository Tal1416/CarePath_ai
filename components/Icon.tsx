import type { CSSProperties } from "react";

type IconProps = {
  name: string;
  className?: string;
  fill?: boolean;
  weight?: number;
  /** font-size in px */
  size?: number;
  style?: CSSProperties;
};

/** Material Symbols (Outlined) glyph with optional fill/weight variation. */
export default function Icon({ name, className = "", fill = false, weight = 400, size, style }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={{
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' 24`,
        ...(size ? { fontSize: `${size}px` } : {}),
        ...style,
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
