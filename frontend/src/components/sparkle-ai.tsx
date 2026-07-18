import React from "react";
import { Sparkles } from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface SparklesAIBadgeProps {
  text?: string;
  className?: string;
}

export const SparklesAIBadge: React.FC<SparklesAIBadgeProps> = ({ 
  text = "AI-Powered", 
  className 
}) => {
  return (
    <div
      className={twMerge(
        clsx(
          "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-purple-500/10 to-indigo-500/10 border border-purple-500/20 text-[11px] font-semibold text-purple-300 shadow-md shadow-purple-500/5 animate-pulse",
          className
        )
      )}
    >
      <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-spin-slow" />
      <span>{text}</span>
    </div>
  );
};
