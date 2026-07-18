"use client";

import React, { useState } from "react";
import { CheckCircle2, Circle, Calendar, ChevronRight } from "lucide-react";

export interface RoadmapStep {
  week: number;
  title: string;
  desc: string;
}

interface TimelineProps {
  steps: RoadmapStep[];
  onStepComplete?: (week: number) => void;
  completedWeeks?: number[];
}

export const Timeline: React.FC<TimelineProps> = ({
  steps,
  onStepComplete,
  completedWeeks = []
}) => {
  const [activeStep, setActiveStep] = useState<number>(1);

  return (
    <div className="relative border-l border-white/10 pl-6 ml-4 space-y-8 py-4">
      {steps.map((step, idx) => {
        const isCompleted = completedWeeks.includes(step.week);
        const isActive = activeStep === step.week;

        return (
          <div key={step.week} className="relative group text-left">
            {/* Connection Node */}
            <div className="absolute -left-[35px] top-1.5 transition-transform duration-300 group-hover:scale-110">
              <button
                onClick={() => onStepComplete && onStepComplete(step.week)}
                className={`w-6.5 h-6.5 rounded-full flex items-center justify-center border cursor-pointer transition ${
                  isCompleted 
                    ? "bg-purple-600 border-purple-500 text-white" 
                    : "bg-background border-white/20 text-muted-foreground hover:border-purple-400"
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <Circle className="w-3 h-3 text-muted-foreground" />
                )}
              </button>
            </div>

            {/* Step Card Content */}
            <div
              onClick={() => setActiveStep(step.week)}
              className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-white/5 border-purple-500/30 shadow-lg shadow-purple-500/5 -translate-x-1"
                  : "bg-transparent border-white/5 hover:bg-white/2 hover:border-white/10"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                    Week {step.week}
                  </span>
                </div>
                {isCompleted && (
                  <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full font-medium">
                    Completed
                  </span>
                )}
              </div>

              <h4 className="text-sm font-semibold text-foreground mt-2 group-hover:text-purple-300 transition">
                {step.title}
              </h4>
              
              <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                {step.desc}
              </p>
              
              {isActive && (
                <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-[11px] text-purple-300 font-medium">
                  <span>Explore learning modules</span>
                  <ChevronRight className="w-3 h-3 animate-pulse" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
