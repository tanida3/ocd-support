"use client";

import { ReactNode } from "react";

export function FeatureInfo({
  icon,
  description,
  tip,
}: {
  icon: ReactNode;
  description: string;
  tip?: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-primary/5 border border-primary/10 rounded-xl p-4 mt-3 animate-fade-in-up">
      <div className="flex-shrink-0 mt-0.5">{icon}</div>
      <div>
        <p className="text-sm text-foreground-soft leading-relaxed">
          {description}
        </p>
        {tip && (
          <p className="text-xs text-muted mt-1.5 leading-relaxed">{tip}</p>
        )}
      </div>
    </div>
  );
}
