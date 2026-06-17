import { motion } from 'motion/react';
import { useEffect, useState, FC } from 'react';
import Logo from './Logo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Non-linear increment
      const increment = Math.random() * 12 + 2; 
      current += increment;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(onComplete, 800); // Hold at 100% briefly before exit animation
      } else {
        setProgress(current);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[10000] bg-brand-dark flex flex-col justify-between px-6 py-8 sm:px-12 sm:py-12 pointer-events-none"
      initial={{ y: 0 }}
      exit={{ 
        y: "-100vh", 
        borderBottomLeftRadius: "50% 20%",
        borderBottomRightRadius: "50% 20%",
        transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] } 
      }}
    >
      {/* Background Liquid Fill (Cheese rising) */}
      <motion.div 
        className="absolute inset-0 bg-brand-yellow z-0"
        initial={{ height: "0%" }}
        animate={{ height: `${progress}%` }}
        style={{ bottom: 0, top: 'auto' }}
        transition={{ ease: "easeOut", duration: 0.2 }}
      >
        {/* Wavy top edge of the liquid */}
        {progress > 0 && progress < 100 && (
          <div className="absolute top-0 left-0 w-full transform -translate-y-[98%] text-brand-yellow h-8 sm:h-12 overflow-hidden pointer-events-none">
             <svg className="w-[200%] h-full animate-[wave_3s_linear_infinite]" viewBox="0 0 1000 100" preserveAspectRatio="none" fill="currentColor">
               <path d="M0,100 C150,100 250,0 500,0 C750,0 850,100 1000,100 L1000,150 L0,150 Z"></path>
             </svg>
          </div>
        )}
      </motion.div>
      
      {/* Top section */}
      <div className="relative z-10 flex justify-between items-start text-brand-white">
        <Logo className="w-16 h-16 sm:w-24 sm:h-24 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]" />
        <span className="font-mouse text-2xl sm:text-4xl lg:text-5xl uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Est. 1982
        </span>
      </div>

      {/* Middle section: HUGE texts */}
      <div className="relative z-10 flex flex-col items-center justify-center text-brand-white my-auto">
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "110%", rotate: 5 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
            className="font-modak text-[16vw] sm:text-[14vw] leading-[0.8] tracking-widest text-center drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)] text-stroke-dark-sm"
          >
            PREPARING
          </motion.div>
        </div>
        <div className="overflow-hidden">
          <motion.div
            initial={{ y: "110%", rotate: -5 }}
            animate={{ y: "0%", rotate: 0 }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
            className="font-modak text-[16vw] sm:text-[14vw] leading-[0.8] tracking-widest text-center text-brand-orange drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)] text-stroke-white-sm"
          >
            CRAVINGS
          </motion.div>
        </div>
      </div>

      {/* Bottom section: Progress indicator */}
      <div className="relative z-10 flex justify-between items-end text-brand-white font-mouse">
        <div className="flex flex-col gap-0 sm:gap-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          <span className="text-lg sm:text-2xl uppercase tracking-widest opacity-90">Loading Experience</span>
          <span className="text-lg sm:text-2xl uppercase tracking-widest opacity-90">Please Wait...</span>
        </div>
        <div className="overflow-hidden">
          <motion.span 
            className="block text-6xl sm:text-8xl lg:text-[10rem] leading-[0.8] tracking-widest drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
            key={Math.floor(progress)}
            initial={{ y: "50%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {Math.floor(progress)}%
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

export default LoadingScreen;
