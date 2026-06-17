import { motion } from 'motion/react';

interface WavyDividerProps {
  className?: string;
  fill?: string;
  inverted?: boolean;
}

export default function WavyDivider({ className = "", fill = "currentColor", inverted = false }: WavyDividerProps) {
  return (
    <div className={`absolute left-0 w-full overflow-hidden leading-[0] ${className} ${inverted ? 'rotate-180' : ''}`}>
      <motion.svg
        className="relative block w-[200%] h-[60px] sm:h-[100px] md:h-[150px]"
        viewBox="0 0 2400 120"
        preserveAspectRatio="none"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
      >
        {/* Deepest/fastest wave */}
        <path
          d="M0,60 C150,100 350,0 600,60 C850,120 1050,40 1200,60 C1350,100 1550,0 1800,60 C2050,120 2250,40 2400,60 L2400,120 L0,120 Z"
          fill={fill}
          opacity="0.3"
        />
        {/* Middle wave */}
        <path
          d="M0,80 C200,120 400,20 600,80 C800,140 1000,40 1200,80 C1400,120 1600,20 1800,80 C2000,140 2200,40 2400,80 L2400,120 L0,120 Z"
          fill={fill}
          opacity="0.6"
        />
        {/* Front wave */}
        <path
          d="M0,100 C250,140 450,40 600,100 C750,160 1000,60 1200,100 C1450,140 1650,40 1800,100 C1950,160 2200,60 2400,100 L2400,120 L0,120 Z"
          fill={fill}
        />
      </motion.svg>
    </div>
  );
}
