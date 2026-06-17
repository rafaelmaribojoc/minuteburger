import React from 'react';

export default function Logo({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Background shape */}
      <path 
        d="M 20 100 A 80 80 0 0 1 180 100 L 180 160 Q 180 185 155 185 L 45 185 Q 20 185 20 160 Z" 
        fill="var(--color-brand-yellow)" 
      />
      {/* Top Bun arc */}
      <path 
        d="M 40 100 A 60 60 0 0 1 160 100" 
        fill="none" 
        stroke="var(--color-brand-orange)" 
        strokeWidth="10" 
        strokeLinecap="round" 
      />
      {/* Tick marks */}
      <path 
        d="M 100 45 L 100 55 M 65 65 L 75 70 M 135 65 L 125 70" 
        fill="none" 
        stroke="var(--color-brand-orange)" 
        strokeWidth="8" 
        strokeLinecap="round" 
      />
      {/* Hands */}
      <path 
        d="M 85 85 L 100 95 L 125 80" 
        fill="none" 
        stroke="var(--color-brand-orange)" 
        strokeWidth="9" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* Text MINUTE */}
      <text 
        x="100" 
        y="135" 
        fontFamily="sans-serif" 
        fontWeight="900" 
        fontSize="28" 
        fill="var(--color-brand-dark)" 
        stroke="var(--color-brand-dark)"
        strokeWidth="2"
        strokeLinejoin="round"
        textAnchor="middle" 
        letterSpacing="-1"
      >
        MINUTE
      </text>
      {/* Text BURGER */}
      <text 
        x="100" 
        y="162" 
        fontFamily="sans-serif" 
        fontWeight="900" 
        fontSize="28" 
        fill="var(--color-brand-dark)" 
        stroke="var(--color-brand-dark)"
        strokeWidth="2"
        strokeLinejoin="round"
        textAnchor="middle" 
        letterSpacing="-1"
      >
        BURGER
      </text>
      {/* Bottom smile curve */}
      <path 
        d="M 50 174 Q 100 186 150 174" 
        fill="none" 
        stroke="var(--color-brand-orange)" 
        strokeWidth="8" 
        strokeLinecap="round" 
      />
    </svg>
  );
}
