import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const ParallaxImage = ({ src, className, yOffset = 100 }: { src: string, className: string, yOffset?: number | number[] }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], Array.isArray(yOffset) ? yOffset : [-yOffset, yOffset]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <motion.img 
      ref={ref}
      src={src}
      className={`absolute pointer-events-none select-none z-0 mix-blend-multiply opacity-30 ${className}`}
      style={{ y, rotate }}
    />
  );
};

export default function Story() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="min-h-[200vh] bg-brand-yellow pt-28 sm:pt-36 pb-32 relative overflow-hidden">
      {/* Background Parallax Elements */}
      <ParallaxImage src="/customer.png" className="w-[300px] sm:w-[500px] top-[10%] -left-[10%]" yOffset={[200, -200]} />
      <ParallaxImage src="/layers-burger.png" className="w-[200px] sm:w-[400px] top-[30%] -right-[5%]" yOffset={[-150, 150]} />
      <ParallaxImage src="/customer.png" className="w-[250px] sm:w-[450px] top-[60%] -left-[5%]" yOffset={[150, -150]} />
      <ParallaxImage src="/layers-burger.png" className="w-[300px] sm:w-[500px] top-[80%] -right-[10%]" yOffset={[-200, 200]} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-24 sm:mb-32 min-h-[40vh] flex flex-col justify-center">
          <motion.h1 
            initial={{ y: 100, opacity: 0, rotate: -5 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="text-brand-white text-[clamp(4rem,12vw,8rem)] leading-[0.8] font-modak uppercase text-stroke-orange drop-shadow-md relative"
          >
            OUR STORY
          </motion.h1>
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-brand-orange font-mouse text-3xl sm:text-5xl mt-8 uppercase tracking-widest bg-brand-white/80 inline-block self-center px-6 py-2 rounded-xl border-[3px] border-brand-orange shadow-[6px_6px_0_rgba(255,95,0,1)] -rotate-2"
          >
            Creating everyday happiness since 1982
          </motion.p>
        </div>

        {/* Timeline Line */}
        <div className="absolute left-8 sm:left-1/2 top-[40vh] bottom-0 w-1 sm:-mx-0.5 bg-brand-orange/30 rounded-full z-0 origin-top hidden md:block">
           <motion.div 
             className="absolute top-0 left-0 w-full bg-brand-orange rounded-full"
             style={{ height: "100%", scaleY: pathLength, originY: 0 }}
           />
        </div>

        <div className="space-y-32 sm:space-y-48 relative z-10">
          
          <motion.section 
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="group bg-brand-white border-[4px] border-brand-dark rounded-[2rem] p-8 sm:p-12 shadow-[8px_8px_0_rgba(38,27,21,1)] hover:shadow-[16px_16px_0_rgba(38,27,21,1)] hover:-translate-y-2 transition-all duration-300 relative ml-0 sm:w-[85%] md:w-[70%]"
          >
            <div className="absolute -top-8 -left-4 sm:-left-8 bg-brand-orange text-brand-white font-modak text-5xl sm:text-6xl px-8 py-3 rounded-xl border-[4px] border-brand-dark shadow-[6px_6px_0_rgba(38,27,21,1)] group-hover:rotate-[-5deg] transition-transform duration-300">
              1982
            </div>
            {/* Connector Dot */}
            <div className="hidden md:block absolute top-1/2 -right-[15%] w-8 h-8 rounded-full border-[4px] border-brand-dark bg-brand-yellow shadow-[4px_4px_0_rgba(38,27,21,1)] z-20 group-hover:bg-brand-orange transition-colors" />

            <h2 className="font-modak text-4xl sm:text-6xl text-brand-orange mb-6 mt-8 sm:mt-4 group-hover:scale-105 origin-left transition-transform duration-300">The Origins</h2>
            <div className="font-mouse text-2xl sm:text-3xl text-brand-dark space-y-4 leading-relaxed group-hover:opacity-100 opacity-90 transition-opacity">
              <p>
                The Minute Burger story began in 1982 when it was established by Leslie Corporation, a prominent manufacturing company in the Philippines best known for producing Clover Chips.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>It started humbly as a single mobile store located at a gasoline station in Pasig City.</li>
                <li>The founders recognized a strong demand for quick, affordable, and filling meals among the busy students, commuters, and office workers of Metro Manila.</li>
                <li>To meet this need, the company strategically placed small kiosks and food stalls in areas with heavy foot traffic, such as bus terminals and schools.</li>
              </ul>
            </div>
          </motion.section>

          <motion.section 
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="group bg-brand-orange border-[4px] border-brand-dark rounded-[2rem] p-8 sm:p-12 shadow-[8px_8px_0_rgba(38,27,21,1)] hover:shadow-[16px_16px_0_rgba(38,27,21,1)] hover:-translate-y-2 transition-all duration-300 relative ml-auto sm:w-[85%] md:w-[70%]"
          >
            <div className="absolute -top-8 -right-4 sm:-right-8 bg-brand-white text-brand-dark font-modak text-5xl sm:text-6xl px-8 py-3 rounded-xl border-[4px] border-brand-dark shadow-[6px_6px_0_rgba(38,27,21,1)] group-hover:rotate-[5deg] transition-transform duration-300">
              GROWTH
            </div>
            {/* Connector Dot */}
            <div className="hidden md:block absolute top-1/2 -left-[15%] w-8 h-8 rounded-full border-[4px] border-brand-dark bg-brand-yellow shadow-[4px_4px_0_rgba(38,27,21,1)] z-20 group-hover:bg-brand-white transition-colors" />

            <h2 className="font-modak text-4xl sm:text-6xl text-brand-white mb-6 mt-8 sm:mt-4 text-stroke-dark-sm group-hover:scale-105 origin-left transition-transform duration-300">Adapting to the Market</h2>
            <div className="font-mouse text-2xl sm:text-3xl text-brand-white space-y-4 leading-relaxed group-hover:opacity-100 opacity-90 transition-opacity">
              <p>
                As burger joints began mushrooming across prime locations in the metropolis, Minute Burger innovated to stay accessible.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>The brand adopted a mobile cart store design, allowing it to venture deeper into residential neighborhood streets.</li>
                <li>It eventually transitioned to operating its stores 24/7, catering to customers at any hour.</li>
                <li>Through this growth, Minute Burger became famous for its signature <strong className="text-brand-dark">"Buy 1 Take 1"</strong> concept, cementing its reputation for providing great-tasting, value-for-money meals for "on-the-go" Filipinos.</li>
              </ul>
            </div>
          </motion.section>

          <motion.section 
             initial={{ y: 100, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="group bg-brand-white border-[4px] border-brand-dark rounded-[2rem] p-8 sm:p-12 shadow-[8px_8px_0_rgba(38,27,21,1)] hover:shadow-[16px_16px_0_rgba(38,27,21,1)] hover:-translate-y-2 transition-all duration-300 relative sm:w-[85%] md:w-[70%]"
          >
            <div className="absolute -top-8 -left-4 sm:-left-8 bg-brand-yellow text-brand-dark font-modak text-5xl sm:text-6xl px-8 py-3 rounded-xl border-[4px] border-brand-dark shadow-[6px_6px_0_rgba(38,27,21,1)] group-hover:rotate-[-5deg] transition-transform duration-300">
              2003
            </div>
            {/* Connector Dot */}
            <div className="hidden md:block absolute top-1/2 -right-[15%] w-8 h-8 rounded-full border-[4px] border-brand-dark bg-brand-orange shadow-[4px_4px_0_rgba(38,27,21,1)] z-20 group-hover:bg-brand-yellow transition-colors" />

            <h2 className="font-modak text-4xl sm:text-6xl text-brand-orange mb-6 mt-8 sm:mt-4 group-hover:scale-105 origin-left transition-transform duration-300">Franchising & Expansion</h2>
            <div className="font-mouse text-2xl sm:text-3xl text-brand-dark space-y-4 leading-relaxed group-hover:opacity-100 opacity-90 transition-opacity">
              <p>
                For its first two decades, Minute Burger operated exclusively as a company-owned chain. A massive turning point in the company's trajectory occurred in 2003 when it officially ventured into franchising.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Minute Burger implemented a unique multi-unit franchising system, which required franchise partners to open multiple stores within a given timeframe and territory.</li>
                <li>This approach rapidly accelerated the brand's expansion, taking it beyond Metro Manila and into key areas like Central Luzon, Metro Cebu, and Davao.</li>
                <li>Today, Minute Burger has grown from a single gas station cart into a fast-food powerhouse with over 600 stores nationwide.</li>
              </ul>
            </div>
          </motion.section>

          <motion.section 
             initial={{ y: 100, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ type: "spring", stiffness: 100, damping: 20 }}
            className="group bg-brand-dark text-brand-white border-[4px] border-brand-dark rounded-[2rem] p-8 sm:p-12 shadow-[8px_8px_0_rgba(255,95,0,1)] hover:shadow-[16px_16px_0_rgba(255,95,0,1)] hover:-translate-y-2 transition-all duration-300 relative ml-auto sm:w-[85%] md:w-[70%]"
          >
            <div className="absolute -top-8 -right-4 sm:-right-8 bg-[#181210] border-[4px] border-brand-orange text-brand-orange font-modak text-5xl sm:text-6xl px-8 py-3 rounded-xl shadow-[6px_6px_0_rgba(255,95,0,0.5)] group-hover:rotate-[5deg] transition-transform duration-300">
              TODAY
            </div>
             {/* Connector Dot */}
             <div className="hidden md:block absolute top-1/2 -left-[15%] w-8 h-8 rounded-full border-[4px] border-brand-orange bg-brand-yellow shadow-[4px_4px_0_rgba(38,27,21,1)] z-20 group-hover:bg-[#181210] transition-colors" />

            <h2 className="font-modak text-4xl sm:text-6xl text-brand-yellow mb-6 mt-8 sm:mt-4 group-hover:scale-105 origin-left transition-transform duration-300">The Modern Brand</h2>
            <div className="font-mouse text-2xl sm:text-3xl space-y-4 leading-relaxed group-hover:opacity-100 opacity-80 transition-opacity">
              <p>
                As the brand aged, it realized the need to resonate with a younger generation of consumers. Minute Burger underwent a brand revitalization to bridge the gap between its strong social media presence and its physical store experience.
              </p>
              <p>
                Today, the brand positions itself as a "fun and adventurous" company, driven by a core mission of "creating everyday happiness" through affordable, quality food meant to be shared.
              </p>
            </div>
          </motion.section>

        </div>
      </div>
    </div>
  );
}
