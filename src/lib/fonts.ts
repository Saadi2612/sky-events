import { Instrument_Serif, Inter } from "next/font/google";

/**
 * Two families, three roles (wired up in globals.css):
 *
 *   --font-display  Instrument Serif — headings, the brand's voice
 *   --font-body     Inter — running copy
 *   --font-ui       Inter — tracked micro-labels, nav, buttons, form fields
 *
 * note: this departs from the extracted ramp.com system, which specifies Times
 * at weight 400 for everything. Instrument Serif is a display face — it carries
 * the headline sizes with more contrast than Times, but it is thin and tiring
 * at 16px, so running copy moves to Inter rather than staying on the display
 * face. Everything else in the system (mono palette, flat material, Fibonacci
 * spacing, square corners) is untouched.
 */

export const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: ["400"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const fontVariables = `${instrumentSerif.variable} ${inter.variable}`;
