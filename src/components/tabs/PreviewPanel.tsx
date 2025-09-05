import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Effects } from "../../types";


interface PreviewPanelProps {
  text: string;
  setText: (text: string) => void;
  fontFamily: string;
  fontSize: number;
  fontWeight: React.CSSProperties["fontWeight"];
  textAlign: "left" | "center" | "right";
  setTextAlign: (align: "left" | "center" | "right") => void;
  lineHeight: number;
  letterSpacing: number;
  effects: Effects;
  gradientStyle: React.CSSProperties;
  underlineStyle: React.CSSProperties;
  getSegmentStyle: (index: number) => React.CSSProperties;
  copyToClipboard: () => void;
  copied: boolean;
}

const PreviewPanel: React.FC<PreviewPanelProps> = ({
  text,
  setText,
  fontFamily,
  fontSize,
  fontWeight,
  textAlign,
  setTextAlign,
  lineHeight,
  letterSpacing,
  effects,
  gradientStyle,
  underlineStyle,
  getSegmentStyle,
  copyToClipboard,
  copied
}) => {
  const letters = text.split("");

  return (
    <div className="w-full lg:w-1/2 p-6 rounded-2xl bg-white shadow-lg border border-gray-100 flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">Preview</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setTextAlign("left")}
            className={`p-2 rounded-lg ${textAlign === "left" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18M3 18h18M3 6h18" />
            </svg>
          </button>
          <button 
            onClick={() => setTextAlign("center")}
            className={`p-2 rounded-lg ${textAlign === "center" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
          <button 
            onClick={() => setTextAlign("right")}
            className={`p-2 rounded-lg ${textAlign === "right" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10H10m11 4H10m11 4H10m-7-8H3m4 4H3m4 4H3" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex items-center justify-center min-h-[300px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6">
        <div
          className="select-none w-full"
          style={{
            fontFamily,
            fontSize: `${fontSize}px`,
            fontWeight,
            textShadow: effects.shadow ? "0 4px 12px rgba(0,0,0,0.15)" : "none",
            textAlign,
            lineHeight,
            letterSpacing: `${letterSpacing}px`
          }}
        >
          {effects.perLetter ? (
            <div className="inline-block">
              {letters.map((ch, i) => (
                <AnimatePresence key={i}>
                  <motion.span
                    initial={effects.fadeIn ? { opacity: 0, y: 10 } : { opacity: 1 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03, duration: 0.35 }}
                    whileHover={effects.hoverGlow ? { scale: 1.05, textShadow: "0 0 12px rgba(99,102,241,0.5)" } : {}}
                    style={{
                      ...gradientStyle,
                      ...underlineStyle,
                      ...getSegmentStyle(i),
                    }}
                    className="inline-block"
                  >
                    {ch === " " ? "\u00A0" : ch}
                  </motion.span>
                </AnimatePresence>
              ))}
            </div>
          ) : (
            <motion.div
              initial={effects.fadeIn ? { opacity: 0, y: 8 } : { opacity: 1 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              style={{
                ...gradientStyle,
                ...underlineStyle,
              }}
            >
              {text}
            </motion.div>
          )}
        </div>
      </div>
      
      <div className="flex gap-3 items-center">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          placeholder="Edit headline..."
        />
        <button
          onClick={copyToClipboard}
          className="px-4 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 transition-colors flex items-center gap-2"
        >
          {copied ? (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Export
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default PreviewPanel;