import React from 'react';

export interface OptiKitLogoProps {
  size?: number;
  showVersion?: boolean;
  version?: string;
  className?: string;
}

export function OptiKitLogo({
  size = 32,
  showVersion = false,
  version = 'v1.4.0',
  className = '',
}: OptiKitLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Precision Swiss Technical Square Mark */}
          <rect
            x="2"
            y="2"
            width="32"
            height="32"
            rx="7"
            fill="var(--surface)"
            stroke="var(--border-strong)"
            strokeWidth="2"
          />
          <path
            d="M11 12H15V24H11"
            stroke="var(--text)"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <rect
            x="17"
            y="15"
            width="6"
            height="6"
            rx="1"
            fill="var(--primary)"
          />
          <path
            d="M25 12H21"
            stroke="var(--text)"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M25 24H21"
            stroke="var(--text)"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
        </svg>
      </div>

      <div className="flex items-center gap-2">
        <span className="font-[family-name:var(--font-display)] font-bold tracking-tight text-[var(--text)] text-lg">
          OptiKit
        </span>
        {showVersion && (
          <span className="font-mono text-[11px] font-medium px-1.5 py-0.5 rounded bg-[var(--surface-2)] text-[var(--text-muted)] border border-[var(--border)]">
            {version}
          </span>
        )}
      </div>
    </div>
  );
}
