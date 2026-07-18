"use client";

import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  hoverEffect?: boolean;
  children: React.ReactNode;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  glow = false,
  hoverEffect = true,
  className,
  children,
  ...props
}) => {
  return (
    <div
      className={twMerge(
        clsx(
          "glass-panel rounded-2xl p-6 transition-all duration-300 relative overflow-hidden",
          hoverEffect && "hover:border-white/10 hover:shadow-2xl hover:shadow-purple-500/5 hover:-translate-y-0.5",
          glow && "shadow-xl shadow-purple-500/5 border-purple-500/10",
          className
        )
      )}
      {...props}
    >
      {glow && (
        <div className="absolute -right-24 -top-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      )}
      {children}
    </div>
  );
};
