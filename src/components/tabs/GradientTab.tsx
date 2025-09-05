import React from "react";
import clsx from "clsx";
import ToggleSwitch from "../ToggleSwitch";
import ColorPicker from "../ColorPicker";
import RangeSlider from "../RangeSlider";
import type { Gradient, BackgroundEffect } from "../../types";

interface GradientTabProps {
  gradient: Gradient;
  setGradient: (gradient: Gradient) => void;
  backgroundEffect: BackgroundEffect;
  setBackgroundEffect: (effect: BackgroundEffect) => void;
}

const GradientTab: React.FC<GradientTabProps> = ({
  gradient,
  setGradient,
  backgroundEffect,
  setBackgroundEffect
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-gray-700">Gradient text</label>
        <ToggleSwitch
          checked={gradient.enabled}
          onChange={(enabled) => setGradient({...gradient, enabled})}
          label={gradient.enabled ? "On" : "Off"}
        />
      </div>
      
      {gradient.enabled && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <ColorPicker
              value={gradient.c1}
              onChange={(c1) => setGradient({...gradient, c1})}
              label="Color 1"
            />
            <ColorPicker
              value={gradient.c2}
              onChange={(c2) => setGradient({...gradient, c2})}
              label="Color 2"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-gray-500 block mb-2">Direction</label>
            <div className="grid grid-cols-4 gap-2">
              {(["right", "left", "up", "down"] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setGradient({...gradient, dir: d})}
                  className={clsx(
                    "p-3 rounded-xl border transition-all flex flex-col items-center", 
                    gradient.dir === d 
                      ? "bg-blue-50 text-blue-700 border-blue-200" 
                      : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {d === "right" ? "→" : d === "left" ? "←" : d === "up" ? "↑" : "↓"}
                  <span className="text-xs mt-1 capitalize">{d}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
      
      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-medium text-gray-700">Background highlight</label>
          <ToggleSwitch
            checked={backgroundEffect.enabled}
            onChange={(enabled) => setBackgroundEffect({...backgroundEffect, enabled})}
            label={backgroundEffect.enabled ? "On" : "Off"}
          />
        </div>
        
        {backgroundEffect.enabled && (
          <div className="mt-4 space-y-4">
            <ColorPicker
              value={backgroundEffect.color}
              onChange={(color) => setBackgroundEffect({...backgroundEffect, color})}
              label="Color"
            />
            
            <div className="grid grid-cols-2 gap-4">
              <RangeSlider
                value={backgroundEffect.padding}
                onChange={(padding) => setBackgroundEffect({...backgroundEffect, padding})}
                min={0}
                max={20}
                label="Padding"
                valueDisplay={`${backgroundEffect.padding}px`}
              />
              <RangeSlider
                value={backgroundEffect.radius}
                onChange={(radius) => setBackgroundEffect({...backgroundEffect, radius})}
                min={0}
                max={20}
                label="Radius"
                valueDisplay={`${backgroundEffect.radius}px`}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GradientTab;