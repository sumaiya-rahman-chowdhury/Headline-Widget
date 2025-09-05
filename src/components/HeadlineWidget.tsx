import React, { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
import { useHeadlineState } from "../hooks/useHeadlineState";
import { useStyleGenerators } from "../hooks/useStyleGenerators";
import TabbedInterface from "./TabbedInterface";
import TextTab from "./tabs/TextTab";
import GradientTab from "./tabs/GradientTab";
import EffectsTab from "./tabs/EffectsTab";
import SegmentsTab from "./tabs/SegmentsTab";
import PreviewPanel from "./tabs/PreviewPanel";


const HeadlineWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState("text");
  const [copied, setCopied] = useState(false);
  
  // Use custom hooks for state management
  const headlineState = useHeadlineState();
  const { gradientStyle, underlineStyle } = useStyleGenerators(
    headlineState.gradient, 
    headlineState.effects
  );

  // Tab configuration
  const tabs = [
    { id: "text", label: "Text" },
    { id: "gradient", label: "Gradient" },
    { id: "effects", label: "Effects" },
    { id: "segments", label: "Segments" }
  ];

  // Function to build export data
  const buildExport = () => {
    return { 
      text: headlineState.text, 
      fontFamily: headlineState.fontFamily, 
      fontSize: headlineState.fontSize, 
      fontWeight: headlineState.fontWeight, 
      gradient: headlineState.gradient, 
      effects: headlineState.effects, 
      backgroundEffect: headlineState.backgroundEffect, 
      segmentStyles: headlineState.segmentStyles 
    };
  };

  // Function to copy to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(buildExport(), null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Function to get segment style for a character
  const getSegmentStyle = (charIndex: number) => {
    const style = headlineState.segmentStyles.find(s => s.index === charIndex);
    if (!style) return {};
    
    return {
      color: style.color,
      backgroundColor: style.backgroundColor,
      textDecoration: style.underline ? "underline" : "none",
      padding: "0 2px",
      borderRadius: "2px"
    };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8 flex flex-col lg:flex-row gap-6 items-start">
      {/* Preview Panel */}
      <PreviewPanel
        text={headlineState.text}
        setText={headlineState.setText}
        fontFamily={headlineState.fontFamily}
        fontSize={headlineState.fontSize}
        fontWeight={headlineState.fontWeight}
        textAlign={headlineState.textAlign}
        setTextAlign={headlineState.setTextAlign}
        lineHeight={headlineState.lineHeight}
        letterSpacing={headlineState.letterSpacing}
        effects={headlineState.effects}
        gradientStyle={gradientStyle}
        underlineStyle={underlineStyle}
        getSegmentStyle={getSegmentStyle}
        copyToClipboard={copyToClipboard}
        copied={copied}
      />

      {/* Controls Panel */}
      <div className="w-full lg:w-1/2 p-6 rounded-2xl bg-white shadow-lg border border-gray-100 overflow-y-auto max-h-[calc(100vh-32px)]">
        <TabbedInterface
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        >
          {activeTab === "text" && (
            <TextTab
              fontFamily={headlineState.fontFamily}
              setFontFamily={headlineState.setFontFamily}
              fontSize={headlineState.fontSize}
              setFontSize={headlineState.setFontSize}
              fontWeight={headlineState.fontWeight}
              setFontWeight={headlineState.setFontWeight}
              letterSpacing={headlineState.letterSpacing}
              setLetterSpacing={headlineState.setLetterSpacing}
              lineHeight={headlineState.lineHeight}
              setLineHeight={headlineState.setLineHeight}
            />
          )}
          
          {activeTab === "gradient" && (
            <GradientTab
              gradient={headlineState.gradient}
              setGradient={headlineState.setGradient}
              backgroundEffect={headlineState.backgroundEffect}
              setBackgroundEffect={headlineState.setBackgroundEffect}
            />
          )}
          
          {activeTab === "effects" && (
            <EffectsTab
              effects={headlineState.effects}
              setEffects={headlineState.setEffects}
            />
          )}
          
          {activeTab === "segments" && (
            <SegmentsTab
              segmentStyles={headlineState.segmentStyles}
              setSegmentStyles={headlineState.setSegmentStyles}
              textLength={headlineState.text.length}
            />
          )}
        </TabbedInterface>
      </div>
    </div>
  );
};

export default HeadlineWidget;