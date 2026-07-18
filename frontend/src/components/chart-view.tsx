"use client";

import React, { useState } from "react";

interface BarData {
  name: string;
  views: number;
}

interface RingData {
  name: string;
  count: number;
}

interface ChartViewProps {
  type: "bar" | "ring";
  barData?: BarData[];
  ringData?: RingData[];
}

export const ChartView: React.FC<ChartViewProps> = ({ 
  type, 
  barData = [], 
  ringData = [] 
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (type === "bar") {
    const maxVal = Math.max(...barData.map(d => d.views), 1);
    const height = 180;
    
    return (
      <div className="w-full text-left">
        <div className="flex items-end justify-between h-[200px] pt-4 px-2 relative border-b border-white/10">
          {barData.map((d, i) => {
            const pct = (d.views / maxVal) * 100;
            const barHeight = (pct / 100) * height;
            const isHovered = hoveredIdx === i;

            return (
              <div 
                key={d.name} 
                className="flex flex-col items-center flex-1 group cursor-pointer relative"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Tooltip */}
                {isHovered && (
                  <div className="absolute -top-12 bg-slate-950 border border-white/15 px-2.5 py-1 rounded-md text-[10px] text-foreground font-semibold shadow-2xl z-20 whitespace-nowrap animate-in fade-in duration-100">
                    {d.views.toLocaleString()} views
                  </div>
                )}

                {/* Bar */}
                <div className="w-8 sm:w-10 bg-white/5 rounded-t-md overflow-hidden relative" style={{ height: `${height}px` }}>
                  <div 
                    className="w-full absolute bottom-0 left-0 bg-gradient-to-t from-indigo-600 to-purple-500 transition-all duration-500 rounded-t-md"
                    style={{ height: `${barHeight}px` }}
                  />
                  {isHovered && (
                    <div className="absolute inset-0 bg-white/5 animate-pulse" />
                  )}
                </div>

                {/* X Axis Label */}
                <span className="text-[9px] text-muted-foreground mt-2 truncate w-full text-center max-w-[80px]">
                  {d.name.split(" ")[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Ring/Donut Chart Ingestion
  const total = ringData.reduce((sum, d) => sum + d.count, 0);
  let accumulatedAngle = 0;
  const size = 150;
  const radius = 50;
  const circ = 2 * Math.PI * radius;
  const colors = ["#8b5cf6", "#6366f1", "#06b6d4", "#10b981", "#f59e0b"];

  return (
    <div className="flex flex-col sm:flex-row items-center justify-around gap-6 py-4">
      {/* SVG Canvas */}
      <div className="relative w-[150px] h-[150px] shrink-0">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          {ringData.map((d, i) => {
            const pct = d.count / total;
            const strokeDash = pct * circ;
            const strokeOffset = circ - strokeDash;
            const currentOffset = circ - (accumulatedAngle / 360) * circ;
            accumulatedAngle += pct * 360;
            const color = colors[i % colors.length];
            const isHovered = hoveredIdx === i;

            return (
              <circle
                key={d.name}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={color}
                strokeWidth={isHovered ? 18 : 14}
                strokeDasharray={`${strokeDash} ${circ - strokeDash}`}
                strokeDashoffset={currentOffset}
                strokeLinecap="round"
                className="transition-all duration-300 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              />
            );
          })}
        </svg>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-foreground">{total}</span>
          <span className="text-[10px] text-muted-foreground uppercase font-semibold">Total Projects</span>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2 text-left">
        {ringData.map((d, i) => {
          const color = colors[i % colors.length];
          const pct = ((d.count / total) * 100).toFixed(0);
          return (
            <div 
              key={d.name} 
              className="flex items-center gap-2.5 cursor-pointer text-xs group"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: color }} />
              <span className={`font-medium transition ${hoveredIdx === i ? "text-purple-400 font-semibold" : "text-muted-foreground"}`}>
                {d.name}: {d.count} ({pct}%)
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
