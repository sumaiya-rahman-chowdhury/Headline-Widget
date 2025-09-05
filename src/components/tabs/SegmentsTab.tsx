
import React from "react";
import ColorPicker from "../ColorPicker";
import type { SegmentStyle } from "../../types";

interface SegmentsTabProps {
  segmentStyles: SegmentStyle[];
  setSegmentStyles: (styles: SegmentStyle[]) => void;
  textLength: number;
}

const SegmentsTab: React.FC<SegmentsTabProps> = ({
  segmentStyles,
  setSegmentStyles,
  textLength
}) => {
  const addSegmentStyle = () => {
    setSegmentStyles([...segmentStyles, {
      index: segmentStyles.length,
      color: "#000000",
      backgroundColor: "#ffecb3",
      underline: false
    }]);
  };

  const removeSegmentStyle = (index: number) => {
    setSegmentStyles(segmentStyles.filter((_, i) => i !== index));
  };

  const updateSegmentStyle = (index: number, updates: Partial<SegmentStyle>) => {
    const updated = [...segmentStyles];
    updated[index] = { ...updated[index], ...updates };
    setSegmentStyles(updated);
  };

  return (
    <div className="space-y-6">
      <button
        onClick={addSegmentStyle}
        className="w-full py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
        Add Segment Style
      </button>
      
      {segmentStyles.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <p>No segment styles added yet.</p>
          <p className="text-sm">Click the button above to style individual characters.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {segmentStyles.map((style, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-xl">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium text-gray-700">Character {style.index + 1}</h3>
                <button
                  onClick={() => removeSegmentStyle(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-3">
                <ColorPicker
                  value={style.color}
                  onChange={(color) => updateSegmentStyle(index, {color})}
                  label="Text Color"
                  showHexInput={false}
                />
                <ColorPicker
                  value={style.backgroundColor}
                  onChange={(backgroundColor) => updateSegmentStyle(index, {backgroundColor})}
                  label="Background"
                  showHexInput={false}
                />
              </div>
              
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={style.underline}
                  onChange={(e) => updateSegmentStyle(index, {underline: e.target.checked})}
                  className="rounded focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Underline</span>
              </label>
              
              <div className="mt-3">
                <label className="text-xs font-medium text-gray-500 block mb-1">Character Index</label>
                <input
                  type="number"
                  min="0"
                  max={textLength - 1}
                  value={style.index}
                  onChange={(e) => updateSegmentStyle(index, {index: Number(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SegmentsTab;