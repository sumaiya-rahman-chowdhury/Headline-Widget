export interface Underline {
  enabled: boolean;
  color: string;
  thickness: number;
  offset: number;
  type: "solid" | "dotted" | "dashed" | "double" | "wavy";
}

export interface Effects {
  perLetter: boolean;
  fadeIn: boolean;
  hoverGlow: boolean;
  shadow: boolean;
  underline: Underline;
}

export interface Gradient {
  enabled: boolean;
  dir: "right" | "left" | "up" | "down";
  c1: string;
  c2: string;
}

export interface BackgroundEffect {
  enabled: boolean;
  color: string;
  padding: number;
  radius: number;
}

export interface SegmentStyle {
  index: number;
  color: string;
  backgroundColor: string;
  underline: boolean;
}