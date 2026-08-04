import type { CSSProperties } from "react";

/**
 * Props for a scroll-revealed element. The observer in
 * `src/components/reveal-observer.tsx` flips `data-reveal` to "in" once the
 * element enters the viewport; the transition lives in globals.css.
 *
 * @param delay stagger in milliseconds
 */
export function reveal(delay = 0) {
  return {
    "data-reveal": "",
    style: { "--reveal-delay": `${delay}ms` } as CSSProperties,
  };
}
