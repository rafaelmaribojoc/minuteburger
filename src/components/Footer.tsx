import Logo from './Logo';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import InteractiveCheeseDrip from './InteractiveCheeseDrip';

const INGREDIENTS = [
  "/cheese.png",
  "/tomato.png",
  "/onion.png",
  "/patty.png",
  "/lettuce.png"
];

const SPICES = Array.from({ length: 10 }).map((_, i) => {
  const typeIndex = i % INGREDIENTS.length;
  const instanceIndex = Math.floor(i / INGREDIENTS.length);
  
  // Pseudo-random stagger for each ingredient type, identical for both instances of the type
  const pseudoRandomOffset = ((typeIndex * 37) % 10) / 10; 
  const baseDelay = pseudoRandomOffset * 1.5;
  
  const duration = 8;
  const delay = baseDelay + instanceIndex * 4; // guarantees 4s separation between same ingredients
  
  return {
    id: i,
    src: INGREDIENTS[typeIndex],
    left: `${15 + Math.random() * 70}%`, // 15% to 85%
    delay: delay,
    duration: duration,
    xOffset: (Math.random() > 0.5 ? 1 : -1) * (150 + Math.random() * 200),
    yPeak: -100 - Math.random() * 80, // strict limit: -100px to -180px so it never exceeds the footer height
    rotStart: Math.random() * 360,
    rotEnd: Math.random() * 360 + 180 * (Math.random() > 0.5 ? 1 : -1)
  };
});

export default function Footer() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <footer className="bg-brand-dark pt-24 sm:pt-32 pb-12 relative z-30 flex flex-col items-center border-t-8 border-brand-orange overflow-hidden">
      
      {/* Interactive Cheese Sauce Drip */}
      <InteractiveCheeseDrip />

      <div className="max-w-7xl mx-auto w-full px-6 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 sm:gap-8 lg:gap-12 mb-16 sm:mb-20">
          <div className="col-span-1 sm:col-span-2 md:col-span-2 flex flex-col items-center sm:items-start text-center sm:text-left">
            <Link to="/" className="flex flex-col sm:flex-row items-center gap-4 mb-6 group">
              <Logo className="w-16 h-16 sm:w-20 sm:h-20 group-hover:-rotate-6 transition-transform text-brand-white" />
              <span className="font-modak text-5xl sm:text-6xl tracking-widest text-brand-white group-hover:text-brand-yellow transition-colors leading-[0.8] sm:leading-none text-center sm:text-left">
                MINUTE BURGER
              </span>
            </Link>
            <p className="text-brand-white/80 max-w-md font-mouse text-2xl sm:text-3xl leading-relaxed">
              The ultimate smashed burger destination. Quality comfort food, served hungry, 24/7 since 1982.
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="font-mouse text-brand-yellow text-3xl sm:text-4xl tracking-widest uppercase mb-6">Explore</h4>
            <ul className="space-y-4 text-brand-white/90 text-xl sm:text-2xl font-mouse">
              <li><Link to="/" className="hover:text-brand-orange hover:pl-2 transition-all">Home</Link></li>
              <li><Link to="/menu" className="hover:text-brand-orange hover:pl-2 transition-all">Menu</Link></li>
              <li><Link to="/story" className="hover:text-brand-orange hover:pl-2 transition-all">Story</Link></li>
              <li><Link to="/#branches" className="hover:text-brand-orange hover:pl-2 transition-all">Locations</Link></li>
            </ul>
          </div>

          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="font-mouse text-brand-yellow text-3xl sm:text-4xl tracking-widest uppercase mb-6">Connect</h4>
            <ul className="space-y-4 text-brand-white/90 text-xl sm:text-2xl font-mouse">
              <li><a href="#" className="hover:text-brand-orange hover:pl-2 transition-all">Facebook</a></li>
              <li><a href="#" className="hover:text-brand-orange hover:pl-2 transition-all">Instagram</a></li>
              <li><a href="#" className="hover:text-brand-orange hover:pl-2 transition-all">TikTok</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t-4 border-brand-orange pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-6 text-xl sm:text-2xl text-brand-white/70 font-mouse text-center md:text-left relative z-20">
          <p>&copy; 2026 MinuteBurger. All rights preserved under strict craving protocols.</p>
          <div className="flex items-center gap-6 sm:gap-8">
            <a href="#" className="hover:text-brand-yellow transition-colors whitespace-nowrap">Privacy Policy</a>
            <a href="#" className="hover:text-brand-yellow transition-colors whitespace-nowrap">Terms of Taste</a>
          </div>
        </div>

        <div className="w-full relative z-40 mt-8 sm:mt-10 mb-4 flex justify-center items-center">
          <p className="font-mouse text-brand-white/40 text-base sm:text-lg lg:text-xl text-center flex flex-col sm:flex-row items-center gap-1 sm:gap-2 transition-colors hover:text-brand-white/70">
            Made with hunger by 
            <a href="https://www.facebook.com/raffi.nakamura/" target="_blank" rel="noopener noreferrer" className="font-modak text-brand-yellow/60 tracking-widest text-xl sm:text-2xl pt-1 hover:text-brand-yellow transition-colors cursor-pointer">
              Rafael Nakamura Maribojoc
            </a>
          </p>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none w-full h-full z-10 overflow-hidden">
        {/* Animated Flying Ingredients */}
        {isMounted && SPICES.map((spice) => (
          <motion.img
            key={spice.id}
            src={spice.src}
            className="absolute bottom-0 w-20 md:w-32 lg:w-48 object-contain z-10 pointer-events-none drop-shadow-2xl"
            style={{ left: spice.left }}
            initial={{ y: 200, x: 0, rotate: spice.rotStart }}
            animate={{ 
              y: [200, spice.yPeak, 200, 200], 
              x: [0, spice.xOffset, spice.xOffset * 2, spice.xOffset * 2],
              rotate: [spice.rotStart, spice.rotStart + spice.rotEnd / 2, spice.rotEnd, spice.rotEnd]
            }}
            transition={{
              y: {
                duration: spice.duration,
                repeat: Infinity,
                ease: ["easeOut", "easeIn", "linear"],
                times: [0, 0.25, 0.5, 1],
                delay: spice.delay
              },
              x: {
                duration: spice.duration,
                repeat: Infinity,
                ease: ["linear", "linear", "linear"],
                times: [0, 0.25, 0.5, 1],
                delay: spice.delay
              },
              rotate: {
                duration: spice.duration,
                repeat: Infinity,
                ease: ["linear", "linear", "linear"],
                times: [0, 0.25, 0.5, 1],
                delay: spice.delay
              }
            }}
          />
        ))}
      </div>
    </footer>
  );
}
