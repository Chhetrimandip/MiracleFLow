import React from "react";

interface LogoProps {
  variant?: "symbol" | "full";
  className?: string;
  height?: number;
  scheme?: "light" | "dark";
}

export default function Logo({
  variant = "full",
  className = "",
  height = 32,
  scheme = "light",
}: LogoProps) {
  const outputColor = scheme === "dark" ? "var(--color-bone)" : "var(--color-ink)";
  const wordmarkColor = scheme === "dark" ? "var(--color-bone)" : "var(--color-ink)";
  const symbolWidth = (1100 / 800) * height;

  if (variant === "symbol") {
    return (
      <svg
        viewBox="0 0 1200 800"
        width={symbolWidth}
        height={height}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <path d="M160,400 C380,400 460,400 600,400" stroke="var(--color-clay)" strokeWidth="20" strokeLinecap="round" />
        <path d="M160,330 C360,330 460,400 600,400" stroke="var(--color-clay)" strokeWidth="20" strokeLinecap="round" />
        <path d="M160,470 C360,470 460,400 600,400" stroke="var(--color-clay)" strokeWidth="20" strokeLinecap="round" />
        <circle cx="600" cy="400" r="52" fill="var(--color-vermillion)" />
        <path d="M655,400 H1040" stroke={outputColor} strokeWidth="36" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <div className={`flex items-center gap-2 sm:gap-3 select-none shrink-0 ${className}`} style={{ height }}>
      <svg
        viewBox="0 0 1200 800"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
      >
        <path d="M160,400 C380,400 460,400 600,400" stroke="var(--color-clay)" strokeWidth="20" strokeLinecap="round" />
        <path d="M160,330 C360,330 460,400 600,400" stroke="var(--color-clay)" strokeWidth="20" strokeLinecap="round" />
        <path d="M160,470 C360,470 460,400 600,400" stroke="var(--color-clay)" strokeWidth="20" strokeLinecap="round" />
        <circle cx="600" cy="400" r="52" fill="var(--color-vermillion)" />
        <path d="M655,400 H1040" stroke={outputColor} strokeWidth="36" strokeLinecap="round" />
      </svg>
      <span
        className="font-display font-bold tracking-wider uppercase shrink-0 whitespace-nowrap"
        style={{ fontSize: `${height * 0.7}px`, lineHeight: 1, color: wordmarkColor }}
      >
        MiracleFlow
      </span>
    </div>
  );
}
