import type { CSSProperties } from "react";

/** Typed helper for inline styles that carry CSS custom properties (e.g. `--i`). */
export function cssVars(vars: Record<string, string | number>): CSSProperties {
  return vars as CSSProperties;
}
