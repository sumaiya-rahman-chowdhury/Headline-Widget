import React from "react";

interface ColorPickerProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  showHexInput?: boolean;
}

const ColorPicker: React.FC<ColorPickerProps> = ({
  value,
  onChange,
  label,
  showHexInput = true
}) => {
  return (
    <div>
      <label className="text-xs font-medium text-gray-500 block mb-2">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 p-0 border border-gray-200 rounded-lg cursor-pointer"
        />
        {showHexInput && (
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm"
          />
        )}
      </div>
    </div>
  );
};

export default ColorPicker;