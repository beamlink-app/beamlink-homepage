export type ServeMode = "dev" | "preview" | "none";

export type ViewportCase = {
  readonly name: "desktop" | "tablet" | "mobile";
  readonly width: number;
  readonly height: number;
};

export type ViewportResult = {
  readonly viewport: string;
  readonly overflow: number;
  readonly heroImageNaturalWidth: number;
  readonly primaryCtaVisible: boolean;
  readonly secondaryCtaVisible: boolean;
  readonly primaryBeforeSecondary: boolean;
  readonly heroVisualTop: number;
  readonly heroVisualBottom: number;
  readonly nextSectionHintTop: number;
};

export const viewports: readonly ViewportCase[] = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 900 },
];
