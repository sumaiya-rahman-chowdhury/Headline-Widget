import { useMemo } from "react";
import type { Gradient, Effects } from "../types";

export const useStyleGenerators = (gradient: Gradient, effects: Effects) => {
  const gradientStyle = useMemo(() => {
    if (!gradient.enabled) return {};
    let deg = "90deg";
    if (gradient.dir === "left") deg = "270deg";
    if (gradient.dir === "up") deg = "0deg";
    if (gradient.dir === "down") deg = "180deg";
    return {
      backgroundImage: `linear-gradient(${deg}, ${gradient.c1}, ${gradient.c2})`,
      WebkitBackgroundClip: "text",
      backgroundClip: "text",
      color: "transparent",
    } as React.CSSProperties;
  }, [gradient]);

  const underlineStyle = useMemo(() => {
    if (!effects.underline.enabled) return {};
    return {
      textDecorationLine: "underline",
      textDecorationColor: effects.underline.color,
      textDecorationThickness: `${effects.underline.thickness}px`,
      textUnderlineOffset: `${effects.underline.offset}px`,
      textDecorationStyle: effects.underline.type,
    } as React.CSSProperties;
  }, [effects.underline]);

  return {
    gradientStyle,
    underlineStyle
  };
};