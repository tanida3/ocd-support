"use client";

import { useEffect, useState, type ReactNode } from "react";

type ToastType = "success" | "info" | "error" | "warning";

const typeStyles: Record<ToastType, { bar: string; icon: string }> = {
  success: { bar: "bg-success", icon: "text-success" },
  info: { bar: "bg-primary", icon: "text-primary" },
  error: { bar: "bg-danger", icon: "text-danger" },
  warning: { bar: "bg-warning", icon: "text-warning" },
};

const icons: Record<ToastType, ReactNode> = {
  success: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.1" />
      <path d="M6 10l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  info: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.1" />
      <circle cx="10" cy="7" r="1" fill="currentColor" />
      <line x1="10" y1="10" x2="10" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  error: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.1" />
      <path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  warning: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.1" />
      <line x1="10" y1="6" x2="10" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="14" r="1" fill="currentColor" />
    </svg>
  ),
};

export function Toast({
  message,
  type = "success",
  onClose,
}: {
  message: string;
  type?: ToastType;
  onClose: () => void;
}) {
  const [exiting, setExiting] = useState(false);
  const style = typeStyles[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(onClose, 250);
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`flex items-stretch gap-0 bg-card/95 backdrop-blur-md border border-border-light rounded-xl shadow-lg overflow-hidden min-w-[280px] max-w-[380px] ${
        exiting ? "animate-slide-out-right" : "animate-slide-in-right"
      }`}
    >
      <div className={`w-1 flex-shrink-0 ${style.bar}`} />
      <div className="flex items-center gap-3 px-4 py-3.5">
        <span className={`flex-shrink-0 ${style.icon}`}>{icons[type]}</span>
        <p className="text-sm font-medium text-foreground">{message}</p>
      </div>
    </div>
  );
}
