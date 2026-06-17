import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';

export default function LiquidButton({ 
  className = '', 
  children, 
  baseClass = 'bg-brand-white text-brand-dark border-brand-orange',
  hoverTextColorClass = 'text-brand-dark',
  hoverColorClass = 'bg-brand-yellow',
  ...props 
}: any) {
  const [isHovered, setIsHovered] = useState(false);
  const [drips, setDrips] = useState<{height: number, delay: number, duration: number}[]>([]);
  const filterId = useMemo(() => `gooey-${Math.random().toString(36).substr(2, 9)}`, []);

  useEffect(() => {
    // Generate random drips on hover
    if (isHovered) {
      const numDrips = 12 + Math.floor(Math.random() * 8); // 12-20 drips
      const newDrips = Array.from({ length: numDrips }, () => ({
        height: 60 + Math.random() * 60, // Random height up to 120%
        delay: Math.random() * 0.1,
        duration: 0.2 + Math.random() * 0.3
      }));
      setDrips(newDrips);
    }
  }, [isHovered]);

  // Use baseClass for the border/sizing but custom background logic inside
  return (
    <button 
      className={`relative overflow-hidden group ${className} ${baseClass} transition-colors duration-300 isolate`} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {/* Base gooey background container */}
      <div 
        className="absolute inset-[-10px] z-0 pointer-events-none" 
        style={{ filter: `url(#${filterId})` }}
      >
        {/* Main fill that drops down */}
        <motion.div 
          className={`absolute top-0 left-0 w-full h-[120%] ${hoverColorClass} origin-top z-10`}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, ease: 'easeIn' }}
        />
        
        {/* Dynamic pointy cheese drips */}
        <div className="absolute top-0 left-0 w-full h-[120%] z-10 flex justify-between items-start pointer-events-none">
            {drips.map((drip, i) => (
              <motion.div 
                key={i}
                initial={{ height: '0%', scaleY: 0 }}
                animate={{ 
                  height: isHovered ? `${drip.height}%` : '0%',
                  scaleY: isHovered ? 1 : 0
                }}
                transition={{ duration: drip.duration, ease: 'easeOut', delay: drip.delay }}
                className={`${hoverColorClass} rounded-b-full w-full mx-[1px]`}
                style={{ originY: 0, transformOrigin: 'top center' }}
              />
            ))}
        </div>
      </div>

      <span className={`relative z-20 ${isHovered ? hoverTextColorClass : ''} transition-colors duration-300 pointer-events-none block`}>
        {children}
      </span>
      
      {/* SVG Filter for Gooey Effect */}
      <svg width="0" height="0" className="absolute hidden">
        <filter id={filterId}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="gooey" />
          <feComposite in="SourceGraphic" in2="gooey" operator="atop"/>
        </filter>
      </svg>
    </button>
  );
}
