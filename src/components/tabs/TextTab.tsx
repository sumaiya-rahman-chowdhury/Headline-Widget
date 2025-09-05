import React from "react";
import RangeSlider from "../RangeSlider";

interface TextTabProps {
  fontFamily: string;
  setFontFamily: (value: string) => void;
  fontSize: number;
  setFontSize: (value: number) => void;
  fontWeight: React.CSSProperties["fontWeight"];
  setFontWeight: (value: React.CSSProperties["fontWeight"]) => void;
  letterSpacing: number;
  setLetterSpacing: (value: number) => void;
  lineHeight: number;
  setLineHeight: (value: number) => void;
}

const TextTab: React.FC<TextTabProps> = ({
  fontFamily,
  setFontFamily,
  fontSize,
  setFontSize,
  fontWeight,
  setFontWeight,
  letterSpacing,
  setLetterSpacing,
  lineHeight,
  setLineHeight
}) => {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Font family</label>
        <select
          value={fontFamily}
          onChange={(e) => setFontFamily(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        >
          <option value="Inter, sans-serif">Inter</option>
          <option value="'Playfair Display', serif">Playfair Display</option>
          <option value="'Roboto Mono', monospace">Roboto Mono</option>
          <option value="'Poppins', sans-serif">Poppins</option>
          <option value="'Montserrat', sans-serif">Montserrat</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RangeSlider
          value={fontSize}
          onChange={setFontSize}
          min={20}
          max={160}
          label="Font size"
          valueDisplay={`${fontSize}px`}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Weight</label>
          <select
            value={String(fontWeight)}
            onChange={(e) => setFontWeight(Number(e.target.value) as any)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          >
            <option value={300}>Light (300)</option>
            <option value={400}>Regular (400)</option>
            <option value={500}>Medium (500)</option>
            <option value={600}>SemiBold (600)</option>
            <option value={700}>Bold (700)</option>
            <option value={800}>ExtraBold (800)</option>
            <option value={900}>Black (900)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RangeSlider
          value={letterSpacing}
          onChange={setLetterSpacing}
          min={-2}
          max={10}
          label="Letter spacing"
          valueDisplay={`${letterSpacing}px`}
        />
        <RangeSlider
          value={lineHeight}
          onChange={setLineHeight}
          min={0.8}
          max={2}
          step={0.1}
          label="Line height"
          valueDisplay={`${lineHeight}`}
        />
      </div>
    </div>
  );
};

export default TextTab;