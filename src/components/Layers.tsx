import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import WavyDivider from './WavyDivider';

export default function Layers() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [200, -400]);
  const y3 = useTransform(scrollYProgress, [0, 1], [150, -350]);
  const y4 = useTransform(scrollYProgress, [0, 1], [250, -450]);
  const y5 = useTransform(scrollYProgress, [0, 1], [300, -500]);

  return (
    <section ref={sectionRef} id="ourstory" className="relative w-full min-h-[100svh] bg-brand-yellow pt-16 sm:pt-24 pb-16 sm:pb-48 overflow-hidden z-30 flex flex-col items-center justify-center">
      
      <div className="relative z-20 w-full flex flex-col items-center px-4 max-w-[95vw] mt-8 sm:mt-0">
          <p className="text-brand-orange absolute -rotate-6 text-stroke-orange-fill text-center -top-4 sm:top-0 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto text-lg sm:text-3xl md:text-4xl font-modak leading-[0.9] drop-shadow-md z-30 whitespace-nowrap">
            EXPERIENCE
          </p>
          <h2 className="text-center font-modak uppercase text-[clamp(2.5rem,8vw,6rem)] leading-[0.8] w-full text-brand-white text-stroke-orange mt-6 sm:mt-24 relative z-20 pointer-events-none">
            FOOD THAT<br/>FEELS GOOD
          </h2>
      </div>

      {/* Floating ingredients */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-50 pointer-events-none">
        <motion.img 
          src="/cheese.png" 
          className="absolute w-24 sm:w-32 md:w-48 lg:w-64 drop-shadow-xl pointer-events-none"
          style={{ top: '12%', left: '2%' }}
          animate={{ y: [0, -20, 0], rotate: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <motion.div style={{ y: y2 }} className="absolute inset-0 z-50 pointer-events-none">
        <motion.img 
          src="/tomato.png" 
          className="absolute w-20 sm:w-28 md:w-40 lg:w-56 drop-shadow-xl pointer-events-none"
          style={{ bottom: '10%', left: '6%' }}
          animate={{ y: [0, 20, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
      </motion.div>
      <motion.div style={{ y: y3 }} className="absolute inset-0 z-50 pointer-events-none">
        <motion.img 
          src="/onion.png" 
          className="absolute w-16 sm:w-24 md:w-32 lg:w-48 drop-shadow-xl pointer-events-none"
          style={{ top: '15%', right: '4%' }}
          animate={{ y: [0, -15, 0], rotate: [10, -10, 10] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </motion.div>
      <motion.div style={{ y: y4 }} className="absolute inset-0 z-50 pointer-events-none">
        <motion.img 
          src="/patty.png" 
          className="absolute w-[30vw] sm:w-[25vw] md:w-56 lg:w-72 drop-shadow-xl pointer-events-none"
          style={{ bottom: '15%', right: '0%' }}
          animate={{ y: [0, 15, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
      </motion.div>
      <motion.div style={{ y: y5 }} className="absolute inset-0 z-50 pointer-events-none">
        <motion.img 
          src="/lettuce.png" 
          className="absolute w-28 sm:w-36 md:w-48 lg:w-64 drop-shadow-xl pointer-events-none"
          style={{ top: '48%', left: '-2%' }}
          animate={{ y: [0, -15, 0], rotate: [5, -10, 5] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        />
      </motion.div>

      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-[90rem] px-4 lg:px-10 mt-6 sm:mt-12 md:mt-20 relative gap-2 sm:gap-4 md:gap-0">
        <div className="text-center z-40 order-1 md:order-1 flex justify-center md:justify-end md:-mr-12 lg:-mr-20 xl:-mr-24 hover:z-50 pointer-events-auto mb-[-1.5rem] sm:mb-[-2rem] md:mb-0">
            <p className="text-brand-orange font-mouse uppercase leading-[1.1] text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl bg-brand-white p-2 sm:p-2 md:p-3 lg:p-4 rounded-xl border-[3px] sm:border-4 border-brand-orange shadow-[4px_4px_0_rgba(255,95,0,1)] -rotate-6 hover:rotate-0 transition-transform inline-block w-fit">
              Always Open (24/7)<br/> 100% Sulit
            </p>
        </div>
        
        <div className="relative w-[120%] sm:w-full max-w-[350px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[800px] xl:max-w-[1000px] flex justify-center z-30 order-2 md:order-2 pointer-events-none">
            <img src="/layers-burger.png" alt="Minute Burger Layers" className="w-full h-auto drop-shadow-[0_20px_40px_rgba(255,95,0,0.6)] hover:scale-[1.05] transition-transform relative z-20 pointer-events-auto" />
        </div>

        <div className="text-center z-40 order-3 md:order-3 flex justify-center md:justify-start md:-ml-12 lg:-ml-20 xl:-ml-24 hover:z-50 pointer-events-auto mt-[-1rem] sm:mt-[-2rem] md:mt-0">
            <p className="text-brand-orange font-mouse uppercase leading-[1.1] text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-center bg-brand-white p-2 sm:p-2 md:p-3 lg:p-4 rounded-xl border-[3px] sm:border-4 border-brand-orange shadow-[4px_4px_0_rgba(255,95,0,1)] rotate-6 hover:rotate-0 transition-transform inline-block w-fit">
              Buy 1 Take 1 Forever<br/> Filipino Comfort
            </p>
        </div>
      </div>
      
      <WavyDivider className="absolute bottom-0 text-brand-dark z-10 transform translate-y-[2px]" fill="var(--color-brand-dark)" />
    </section>
  );
}
