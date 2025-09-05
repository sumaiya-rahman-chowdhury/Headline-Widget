import React from "react";
import clsx from "clsx";

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  size?: "sm" | "md" | "lg";
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ 
  checked, 
  onChange, 
  label, 
  size = "md" 
}) => {
  const sizeClasses = {
    sm: "w-9 h-5",
    md: "w-10 h-6",
    lg: "w-11 h-7"
  };
  
  const dotSizeClasses = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5"
  };
  
  const dotTransform = {
    sm: "transform translate-x-4",
    md: "transform translate-x-4",
    lg: "transform translate-x-5"
  };

  return (
    <label className="inline-flex items-center cursor-pointer">
      <div className="relative">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <div className={clsx(
          sizeClasses[size],
          "rounded-full transition-colors",
          checked ? "bg-blue-600" : "bg-gray-300"
        )}></div>
        <div className={clsx(
          "absolute left-1 top-1 bg-white rounded-full transition-transform",
          dotSizeClasses[size],
          checked ? dotTransform[size] : ""
        )}></div>
      </div>
      <span className="ml-2 text-sm text-gray-700">{label}</span>
    </label>
  );
};

export default ToggleSwitch;