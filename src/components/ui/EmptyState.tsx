"use client";

import { ReactNode } from "react";

export function EmptyState({
  illustration,
  heading,
  description,
  ctaText,
  onCtaClick,
}: {
  illustration: ReactNode;
  heading: string;
  description: string;
  ctaText?: string;
  onCtaClick?: () => void;
}) {
  return (
    <div className="bg-card border border-border-light rounded-2xl p-10 text-center shadow-xs animate-fade-in-up">
      <div className="flex justify-center mb-5">{illustration}</div>
      <p className="text-foreground font-semibold text-lg mb-2">{heading}</p>
      <p className="text-sm text-foreground-soft leading-relaxed max-w-md mx-auto mb-6">
        {description}
      </p>
      {ctaText && onCtaClick && (
        <button
          onClick={onCtaClick}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300 active:scale-[0.98]"
        >
          {ctaText}
        </button>
      )}
    </div>
  );
}
