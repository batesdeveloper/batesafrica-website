/**
 * Bates brand tokens. Copy of the platform repo's packages/brand. Keep both in sync; CSS versions live in src/app/globals.css.
 * Contrast notes: text pairs below were checked against WCAG AA (4.5:1).
 */
export const colors = {
  forest: "#033823", // primary; text on light backgrounds (13.2:1 on white)
  forestDeep: "#022618",
  growth: "#05A847", // large shapes and fills only; NOT small text on white (3.1:1)
  growthText: "#027A36", // green text on white 5.5:1, mist 5.0:1, growthSoft 4.8:1
  growthSoft: "#E3F5EA",
  growthOnDark: "#5BE08F", // green text on forest (7.9:1)
  gold: "#FBC02D", // the mark's dot; sparing accents; never text on white
  mist: "#F3F6F4",
  ink: "#0E1A14",
  inkMuted: "#4A5A52", // body-secondary on white (7.3:1)
  line: "#DCE3DF",
  white: "#FFFFFF",
} as const;

export const fonts = {
  display: "Outfit", // wordmark and headings (ExtraBold 800)
  body: "Outfit",
} as const;

export const radii = { sm: 8, md: 14, lg: 22, xl: 32, mark: 92 / 380 } as const;

export type BrandColor = keyof typeof colors;
