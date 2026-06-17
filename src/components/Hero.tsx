import { motion, useScroll, useTransform } from 'motion/react';
import WavyDivider from './WavyDivider';

export default function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 250]);

  return (
    <section id="home" className="relative min-h-[100svh] flex flex-col items-center pt-20 sm:pt-32 pb-8 sm:pb-24 overflow-hidden bg-brand-white justify-center">
      
      <div className="relative w-full text-center px-4 z-10 flex flex-col items-center mt-2 sm:mt-auto">
        <h1 className="text-[clamp(4.5rem,22vw,20rem)] leading-[0.8] text-center text-brand-white text-stroke-orange-fill font-mouse uppercase drop-shadow-[0_8px_0_rgba(255,95,0,1)] sm:drop-shadow-[0_12px_0_rgba(255,95,0,1)] lg:drop-shadow-[0_24px_0_rgba(255,95,0,1)] z-10 max-w-[100vw]">
          <span className="block">MINUTE</span>
        </h1>
        
        <p className="absolute top-[-5%] sm:top-[0%] lg:top-[-5%] xl:top-[-8%] left-[2%] md:left-[5%] lg:left-[5%] xl:left-[0%] text-brand-yellow z-20 -rotate-12 text-stroke-orange text-center text-[0.8rem] sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl font-modak leading-[0.9] drop-shadow-xl whitespace-nowrap">
          THE ULTIMATE<br/>B1T1<br/>EXPERIENCE.
        </p>
        
        <p className="absolute bottom-[-10%] sm:bottom-[-5%] lg:bottom-[-10%] xl:bottom-[-15%] right-[2%] md:right-[5%] lg:right-[5%] xl:right-[0%] text-brand-yellow z-20 rotate-12 text-stroke-orange text-center text-[0.8rem] sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl font-modak leading-[0.9] drop-shadow-xl whitespace-nowrap">
          SULIT.<br/>MASARAP.<br/>24/7.
        </p>
      </div>

      <div className="relative text-center w-[65vw] max-w-[280px] sm:max-w-none sm:w-[70vw] md:w-[50vw] lg:w-[40vw] xl:w-[35vw] z-30 pointer-events-none drop-shadow-[0_20px_40px_rgba(255,95,0,0.4)] flex justify-center items-center mt-[-10%] sm:mt-[-5%] mb-2 sm:mb-12">
          <motion.div style={{ y: y1 }} className="relative w-full flex flex-col items-center">
            <motion.div 
              className="relative w-full"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <img 
                src="/hero-burger.png" 
                alt="Minute Burger Signature Smash" 
                className="w-full h-auto object-contain scale-[1.1] sm:scale-[1.2] drop-shadow-xl origin-bottom"
              />
              <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full scale-[1.1] sm:scale-[1.2] z-10 pointer-events-none origin-bottom">
                <g transform="translate(38, 38)">
                  <ellipse cx="0" cy="0" rx="8" ry="10" fill="white" stroke="var(--color-brand-dark)" strokeWidth="1.5" />
                  <motion.circle cx="1" cy="1" r="3.5" fill="var(--color-brand-dark)" animate={{ x: [0, 3, -1, 0], y: [0, -1, 1, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} />
                  <motion.circle cx="2" cy="-1" r="1" fill="white" animate={{ x: [0, 3, -1, 0], y: [0, -1, 1, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} />
                </g>
                <g transform="translate(62, 36)">
                  <ellipse cx="0" cy="0" rx="8" ry="10" fill="white" stroke="var(--color-brand-dark)" strokeWidth="1.5" />
                  <motion.circle cx="-1" cy="1" r="3.5" fill="var(--color-brand-dark)" animate={{ x: [0, 3, -1, 0], y: [0, -1, 1, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.2 }} />
                  <motion.circle cx="0" cy="-1" r="1" fill="white" animate={{ x: [0, 3, -1, 0], y: [0, -1, 1, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.2 }} />
                </g>
              </svg>
            </motion.div>
            <h2 className="absolute bottom-[10%] sm:bottom-[5%] left-1/2 -translate-x-1/2 text-[clamp(2.8rem,20vw,14rem)] leading-[0.8] text-center text-brand-white text-stroke-orange-fill font-mouse uppercase drop-shadow-[0_6px_0_rgba(255,95,0,1)] sm:drop-shadow-[0_8px_0_rgba(255,95,0,1)] z-40 whitespace-nowrap">
              BURGER
            </h2>
          </motion.div>
      </div>

      <div className="w-full relative z-40 mt-4 sm:mt-auto flex flex-col sm:flex-row justify-between px-4 sm:px-12 gap-4 sm:gap-8 items-center max-w-7xl mx-auto pb-4 sm:pb-10 pt-4 sm:pt-0">
        <div className="w-full sm:w-[45%] lg:w-[40%]">
          <p className="text-base sm:text-2xl lg:text-3xl font-mouse text-brand-orange leading-none text-center sm:text-left drop-shadow-sm px-2">
            Smashed hot on the flat top, our prime patties lock in ultimate juiciness under a caramelized crust.
          </p>
        </div>
        <div className="w-full sm:w-[45%] lg:w-[40%] mt-2 sm:mt-0">
          <p className="text-base sm:text-2xl lg:text-3xl font-mouse text-brand-orange leading-none text-center sm:text-right drop-shadow-sm px-2">
            Topped with melted cheese and signature flavors to satisfy your cravings since 1982.
          </p>
        </div>
      </div>

      <WavyDivider className="absolute bottom-0 text-brand-orange z-50 transform translate-y-[2px]" fill="var(--color-brand-orange)" />
    </section>
  );
}
