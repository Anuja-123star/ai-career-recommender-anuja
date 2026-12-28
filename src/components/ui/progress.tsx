import React from "react";
export function Progress({ value = 0, className = "", children }: {
  value?: number; className?: string; children?: React.ReactNode
}) {
  const safeValue = Math.max(0, Math.min(100, value));
  return <div role="progressbar" aria-valuemin={0} aria-valuemax={100}
    aria-valuenow={safeValue} className={`relative w-full overflow-hidden rounded-full ${className}`}>
    <div className="h-full bg-primary transition-all" style={{ width: `${safeValue}%` }} />
    {children}
  </div>;
}
