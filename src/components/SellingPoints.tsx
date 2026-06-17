import { motion } from 'motion/react';
import WavyDivider from './WavyDivider';
import LiquidButton from './LiquidButton';

export default function SellingPoints() {
  return (
    <section id="menu" className="relative h-fit min-h-[100svh] bg-brand-orange text-brand-white pt-20 lg:pt-32 pb-24 sm:pb-48 z-20 overflow-hidden flex flex-col items-center justify-center">
      <div className="relative text-center space-y-2 sm:space-y-4 px-4 z-20 mt-8 sm:mt-12 max-w-[95vw]">
        <p className="text-brand-yellow -rotate-6 text-stroke-orange absolute top-[-1rem] sm:top-[-3rem] md:-left-12 -left-2 text-2xl sm:text-6xl lg:text-7xl font-modak leading-[0.9]">
          TOP CLASSIC
        </p>
        <h2 className="text-[clamp(2.5rem,14vw,10rem)] sm:text-8xl md:text-9xl lg:text-[10rem] font-modak uppercase leading-[0.8] text-stroke-orange-fill text-brand-white -rotate-2">
          JUICY CHEESY<br/>FULLY LOADED
        </h2>
        <p className="text-[1rem] sm:text-3xl lg:text-4xl text-brand-white mt-4 sm:mt-8 max-w-3xl mx-auto font-mouse leading-tight drop-shadow-sm px-2">
          MinuteBurger is back and bolder than ever. Honoring our rich roots, we bring you the ultimate smashed experience fully loaded, hot, and crafted fresh.
        </p>
      </div>

      <div className="mt-8 sm:mt-16 w-full max-w-7xl mx-auto px-6 z-20 relative flex justify-center">
        <LiquidButton 
          baseClass="bg-brand-white text-brand-dark border-brand-orange"
          hoverTextColorClass="text-brand-dark"
          className="text-[1.2rem] sm:text-4xl lg:text-5xl font-mouse px-6 sm:px-16 py-2 sm:py-6 border-[3px] sm:border-[4px] hover:-translate-y-2 transition-transform shadow-[4px_4px_0_rgba(38,27,21,1)] sm:shadow-[8px_8px_0_rgba(38,27,21,1)] uppercase rounded-xl"
        >
          Order Now
        </LiquidButton>
      </div>

      {/* Grid of Polaroid-like Images */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-12 items-center justify-center mt-12 lg:mt-32 max-w-6xl mx-auto px-4 lg:px-10 pb-8 sm:pb-20 z-20">
          <motion.div whileHover={{ scale: 1.05, rotate: 0 }} className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden -rotate-6 shadow-[10px_10px_0_rgba(38,27,21,0.3)] lg:shadow-[15px_15px_0_rgba(38,27,21,0.3)] border-[6px] lg:border-[8px] border-brand-white bg-brand-white">
            <img src="/chimichurri.png" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, rotate: 0 }} className="hidden sm:block w-full aspect-[4/5] rounded-[2rem] overflow-hidden rotate-3 shadow-[10px_10px_0_rgba(38,27,21,0.3)] lg:shadow-[15px_15px_0_rgba(38,27,21,0.3)] border-[6px] lg:border-[8px] border-brand-white bg-brand-white lg:-translate-y-12">
            <img src="/sisig.png" className="w-full h-full object-cover" />
          </motion.div>
          <motion.div whileHover={{ scale: 1.05, rotate: 0 }} className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden rotate-6 lg:rotate-6 sm:-rotate-3 shadow-[10px_10px_0_rgba(38,27,21,0.3)] lg:shadow-[15px_15px_0_rgba(38,27,21,0.3)] border-[6px] lg:border-[8px] border-brand-white bg-brand-white">
            <img src="/shawarma.png" className="w-full h-full object-cover" />
          </motion.div>
      </div>

      <WavyDivider className="absolute bottom-0 text-brand-yellow z-10 transform translate-y-[2px]" fill="var(--color-brand-yellow)" />
    </section>
  );
}
