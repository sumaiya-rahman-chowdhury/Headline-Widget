import { useState } from "react";
import type { BackgroundEffect, Effects, Gradient, SegmentStyle } from "../types";

export const useHeadlineState = () => {
  const [text, setText] = useState("Headline Widget");
  const [fontSize, setFontSize] = useState(64);
  const [fontFamily, setFontFamily] = useState("Inter, sans-serif");
  const [fontWeight, setFontWeight] = useState<React.CSSProperties["fontWeight"]>(700);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [lineHeight, setLineHeight] = useState(1.2);
  const [textAlign, setTextAlign] = useState<"left" | "center" | "right">("center");
  
  const [gradient, setGradient] = useState<Gradient>({
    enabled: true,
    dir: "right",
    c1: "#6366f1",
    c2: "#8b5cf6",
  });
  
  const [effects, setEffects] = useState<Effects>({
    perLetter: true,
    fadeIn: true,
    hoverGlow: true,
    shadow: true,
    underline: {
      enabled: false,
      color: "#000000",
      thickness: 2,
      offset: 4,
      type: "solid",
    },
  });
  
  const [backgroundEffect, setBackgroundEffect] = useState<BackgroundEffect>({
    enabled: false,
    color: "#f0f9ff",
    padding: 8,
    radius: 12,
  });
  
  const [segmentStyles, setSegmentStyles] = useState<SegmentStyle[]>([]);

  return {
    text,
    setText,
    fontSize,
    setFontSize,
    fontFamily,
    setFontFamily,
    fontWeight,
    setFontWeight,
    letterSpacing,
    setLetterSpacing,
    lineHeight,
    setLineHeight,
    textAlign,
    setTextAlign,
    gradient,
    setGradient,
    effects,
    setEffects,
    backgroundEffect,
    setBackgroundEffect,
    segmentStyles,
    setSegmentStyles
  };
};