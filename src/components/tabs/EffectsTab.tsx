import React from "react";
import ToggleSwitch from "../ToggleSwitch";
import ColorPicker from "../ColorPicker";
import RangeSlider from "../RangeSlider";
import type { Effects } from "../../types";

interface EffectsTabProps {
  effects: Effects;
  setEffects: (effects: Effects) => void;
}

const EffectsTab: React.FC<EffectsTabProps> = ({
  effects,
  setEffects
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Animation</label>
        <div className="space-y-3">
          <ToggleSwitch
            checked={effects.perLetter}
            onChange={(perLetter) => setEffects({...effects, perLetter})}
            label="Per-letter animation"
            size="sm"
          />
          <ToggleSwitch
            checked={effects.fadeIn}
            onChange={(fadeIn) => setEffects({...effects, fadeIn})}
            label="Fade-in effect"
            size="sm"
          />
          <ToggleSwitch
            checked={effects.hoverGlow}
            onChange={(hoverGlow) => setEffects({...effects, hoverGlow})}
            label="Hover glow"
            size="sm"
          />
          <ToggleSwitch
            checked={effects.shadow}
            onChange={(shadow) => setEffects({...effects, shadow})}
            label="Text shadow"
            size="sm"
          />
        </div>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <label className="block text-sm font-medium text-gray-700">Underline</label>
          <ToggleSwitch
            checked={effects.underline.enabled}
            onChange={(enabled) => setEffects({
              ...effects, 
              underline: {...effects.underline, enabled}
            })}
            label={effects.underline.enabled ? "On" : "Off"}
          />
        </div>

        {effects.underline.enabled && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <ColorPicker
                value={effects.underline.color}
                onChange={(color) => setEffects({
                  ...effects, 
                  underline: {...effects.underline, color}
                })}
                label="Color"
              />
              <div>
                <label className="text-xs font-medium text-gray-500 block mb-2">Style</label>
                <select
                  value={effects.underline.type}
                  onChange={(e) => setEffects({
                    ...effects, 
                    underline: {...effects.underline, type: e.target.value as any}
                  })}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                >
                  <option value="solid">Solid</option>
                  <option value="dotted">Dotted</option>
                  <option value="dashed">Dashed</option>
                  <option value="double">Double</option>
                  <option value="wavy">Wavy</option>
                </select>
              </div>
            </div>

            <RangeSlider
              value={effects.underline.thickness}
              onChange={(thickness) => setEffects({
                ...effects, 
                underline: {...effects.underline, thickness}
              })}
              min={1}
              max={10}
              label="Thickness"
              valueDisplay={`${effects.underline.thickness}px`}
            />

            <RangeSlider
              value={effects.underline.offset}
              onChange={(offset) => setEffects({
                ...effects, 
                underline: {...effects.underline, offset}
              })}
              min={0}
              max={20}
              label="Offset"
              valueDisplay={`${effects.underline.offset}px`}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default EffectsTab;