import { motion, useScroll, useAnimationFrame } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import WavyDivider from './WavyDivider';

const locations = [
  { name: "METRO MANILA", image: "/metro-manila.jpg" },
  { name: "CEBU", image: "/cebu.webp" },
  { name: "DAVAO", image: "/davao.webp" },
  { name: "CAGAYAN DE ORO", image: "/cdo.jpg" },
  { name: "ILOILO", image: "/iloilo.webp" },
  { name: "BACOLOD", image: "/bacolod.jpg" }
];

export default function Locations() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const mapRefs = useRef<Array<HTMLDivElement | null>>([]);
  const cardCentersRef = useRef<Array<{x: number, y: number}>>([]);
  const [pathData, setPathData] = useState("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end center"]
  });

  useEffect(() => {
    const calculatePath = () => {
      if (!sectionRef.current) return;
      const containerRect = sectionRef.current.getBoundingClientRect();
      const points = [
        { x: -50, y: -400 }, // Behind previous section, slightly left
        { x: containerRect.width * 0.8, y: -200 }, // Swoop right
        { x: containerRect.width * 0.2, y: 0 }, // Swoop left
        { x: containerRect.width * 0.5, y: 100 }, // Center before cards
      ];
      cardCentersRef.current = [];
      
      mapRefs.current.forEach(el => {
        if (el) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left - containerRect.left + rect.width / 2;
          const cy = rect.top - containerRect.top + rect.height / 2;
          points.push({ x: cx, y: cy });
          cardCentersRef.current.push({ x: cx, y: cy });
        }
      });
      
      if (points.length < 2) return;

      // Add an exit point that swoops out to the right
      const lastPoint = points[points.length - 1];
      points.push({
          x: containerRect.width + 100,
          y: containerRect.height + 150 
      });

      let d = `M ${points[0].x} ${points[0].y} `;
      for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        
        if (Math.abs(dx) < 50) {
           // Mostly vertical (mobile or same column)
           const sweep = i % 2 === 0 ? 120 : -120;
           d += `C ${p1.x + sweep} ${p1.y + dy * 0.3}, ${p2.x + sweep} ${p2.y - dy * 0.3}, ${p2.x} ${p2.y} `;
        } else {
           // Horizontal movement (desktop grid)
           d += `C ${p1.x + dx * 0.5} ${p1.y}, ${p2.x - dx * 0.5} ${p2.y}, ${p2.x} ${p2.y} `;
        }
      }
      setPathData(d);
    };

    calculatePath();
    const timeout = setTimeout(calculatePath, 500);
    window.addEventListener('resize', calculatePath);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', calculatePath);
    };
  }, []);

  useAnimationFrame(() => {
    if (!pathRef.current || !planeRef.current) return;
    const progress = scrollYProgress.get();
    
    if (progress <= 0 || progress >= 1) {
      planeRef.current.style.opacity = '0';
      mapRefs.current.forEach((el, i) => {
         if (el) {
             el.style.transform = `scale(1) rotate(${i % 2 === 0 ? 6 : -6}deg)`;
             el.style.filter = "none";
         }
      });
      return;
    }
    
    planeRef.current.style.opacity = '1';
    
    const pathLength = pathRef.current.getTotalLength();
    if (pathLength === 0) return;
    
    // Animate plane to exit fully
    const distance = progress * pathLength;
    const pt = pathRef.current.getPointAtLength(distance);
    
    const sampleDist = Math.min(distance + 2, pathLength);
    const ptNext = pathRef.current.getPointAtLength(sampleDist);
    
    const angle = Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * (180 / Math.PI);
    
    // Plane points DOWN in the image (180 deg / 90 deg down). To make it face 0 deg (right), subtract 90 deg.
    planeRef.current.style.transform = `translate(${pt.x}px, ${pt.y}px) translate(-50%, -50%) rotate(${angle - 90}deg)`;

    // Detect collision
    mapRefs.current.forEach((el, i) => {
        if (!el) return;
        const center = cardCentersRef.current[i];
        if (!center) return;

        const imgEl = el.querySelector('img');
        const dist = Math.hypot(center.x - pt.x, center.y - pt.y);
        
        if (dist < 150) { 
            // Hit!
            el.style.transform = `scale(1.1) rotate(0deg)`;
            el.style.filter = `drop-shadow(0 0 30px rgba(255, 195, 0, 0.8))`;
            el.style.zIndex = "30";
            if(imgEl) imgEl.style.mixBlendMode = 'normal';
        } else if (pt.y > center.y) {
            // Passed
            el.style.transform = `scale(1) rotate(${i % 2 === 0 ? 6 : -6}deg)`;
            el.style.filter = "none";
            el.style.zIndex = "20";
            if(imgEl) imgEl.style.mixBlendMode = 'overlay';
        } else {
            // Not reached
            el.style.transform = `scale(1) rotate(${i % 2 === 0 ? 6 : -6}deg)`;
            el.style.filter = "none";
            el.style.zIndex = "20";
            if(imgEl) imgEl.style.mixBlendMode = 'overlay';
        }
    });

  });

  return (
    <section ref={sectionRef} id="branches" className="relative bg-brand-dark py-16 sm:py-32 z-20 flex flex-col items-center justify-center min-h-[100svh] overflow-visible">
      
      {/* Scroll Path SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible" style={{ opacity: pathData ? 1 : 0 }}>
        <defs>
          <mask id="trail-mask">
            <motion.path
                d={pathData}
                fill="none"
                stroke="white"
                strokeWidth="20"
                strokeLinecap="round"
                style={{ pathLength: scrollYProgress }}
            />
          </mask>
        </defs>
         {/* Dashed trail */}
         <path
           ref={pathRef}
           d={pathData}
           fill="none"
           stroke="#FF5F00"
           strokeWidth="4"
           strokeDasharray="12 12"
           strokeLinecap="round"
           mask="url(#trail-mask)"
         />
      </svg>

      {/* Airplane - Move z-index behind cards by setting to z-10 or keeping cards at higher z-index in animation */}
      <div 
        ref={planeRef} 
        className="absolute top-0 left-0 z-10 pointer-events-none opacity-0 transition-opacity duration-300 w-24 h-24 sm:w-32 sm:h-32 filter drop-shadow-[0_10px_10px_rgba(255,95,0,0.5)]"
        style={{ transformOrigin: 'center center' }}
      >
        <img src="/plane.png" alt="Plane" className="w-full h-full object-contain" />
      </div>

      <div className="text-center mt-2 sm:mt-12 relative z-20 px-4 sm:px-6 w-full max-w-[95vw]">
          <p className="text-brand-yellow -rotate-3 text-center uppercase text-stroke-orange text-2xl sm:text-6xl md:text-7xl font-modak leading-[0.9] mb-2 sm:mb-4 drop-shadow-md">
            take away
          </p>
          <h2 className="text-brand-white text-stroke-orange font-modak uppercase text-[clamp(2.2rem,12vw,10rem)] leading-[0.85] max-w-5xl mx-auto pb-2 sm:pb-4 drop-shadow-lg">
            QUALITY THAT<br className="sm:hidden" /> TRAVELS WITH YOU
          </h2>
          <p className="text-[1rem] sm:text-3xl md:text-4xl lg:text-5xl w-full max-w-4xl mx-auto mt-2 sm:mt-8 text-brand-white font-mouse leading-tight px-2">
            Freshly packed smash burgers, ready to go wherever you crave. From our flat-top to any corner of the globe, we ensure every layer stays hot and juicy.
          </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-14 lg:gap-12 mt-16 sm:mt-24 px-6 lg:px-10 w-full max-w-[90rem] z-20 pb-24 sm:pb-32">
        {locations.map((loc, i) => (
            <motion.div key={loc.name} 
                ref={el => mapRefs.current[i] = el}
                className={`flex flex-col items-center bg-transparent transition-all duration-300 ease-out`}
                style={{ rotate: (i % 2 === 0 ? 6 : -6) }}
            >
              <p className="text-brand-yellow font-modak text-5xl sm:text-6xl mb-4 text-stroke-orange uppercase tracking-widest drop-shadow-md text-center">{loc.name}</p>
              <div className="w-full max-w-[80%] mx-auto aspect-[4/3] sm:aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden border-[6px] border-brand-white shadow-[10px_10px_0_rgba(255,95,0,1)] bg-brand-orange">
                <img src={loc.image} className="w-full h-full object-cover transition-all" style={{ mixBlendMode: 'overlay' }} />
              </div>
            </motion.div>
        ))}
      </div>

      <WavyDivider className="absolute bottom-0 text-brand-white z-30 transform translate-y-[2px]" fill="var(--color-brand-white)" />
    </section>
  );
}
