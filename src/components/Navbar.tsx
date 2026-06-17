import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import LiquidButton from './LiquidButton';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (previous !== undefined && latest > previous && latest > 150) {
      setHidden(true);
      setIsOpen(false);
    } else {
      setHidden(false);
    }
  });

  const getLinkTarget = (item: string) => {
    if (item === 'Home') return '/';
    if (item === 'Menu') return '/menu';
    if (item === 'Story') return '/story';
    return `/#${item.toLowerCase()}`;
  };

  return (
    <motion.nav 
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Logo className="w-16 h-16 sm:w-20 sm:h-20 group-hover:scale-105 transition-transform" />
        </Link>

        <div className="hidden md:flex items-center gap-8 pt-2">
          {['Home', 'Menu', 'Story', 'Locations'].map((item) => (
            <Link 
               key={item} 
               to={getLinkTarget(item)}
               className="text-4xl font-mouse text-brand-dark hover:text-brand-orange transition-colors uppercase tracking-wider">
              {item}
            </Link>
          ))}
        </div>

        <Link to="/menu" className="hidden md:block">
          <LiquidButton 
            baseClass="bg-brand-orange text-brand-white border-brand-orange"
            hoverTextColorClass="text-brand-dark"
            className="font-mouse text-3xl px-8 py-2 rounded-xl uppercase border-[3px] shadow-[4px_4px_0_rgba(38,27,21,1)] hover:shadow-[6px_6px_0_rgba(38,27,21,1)] hover:-translate-y-1 transition-transform"
          >
            Order Now
          </LiquidButton>
        </Link>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-brand-orange pt-2">
          {isOpen ? <X size={44} strokeWidth={3} /> : <MenuIcon size={44} strokeWidth={3} />}
        </button>
      </div>
      
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-[102px] left-0 right-0 bg-brand-white border-b-8 border-brand-orange p-8 flex flex-col gap-6 shadow-2xl"
        >
          {['Home', 'Menu', 'Story', 'Locations'].map((item) => (
            <Link 
              key={item} 
              to={getLinkTarget(item)} 
              className="text-5xl font-mouse text-brand-orange uppercase text-center hover:text-brand-yellow" 
              onClick={() => setIsOpen(false)}>
              {item}
            </Link>
          ))}
          <Link to="/menu" onClick={() => setIsOpen(false)}>
            <LiquidButton 
              baseClass="bg-brand-orange text-brand-white border-brand-orange"
              hoverTextColorClass="text-brand-dark"
              className="font-mouse text-4xl px-8 py-4 mt-4 rounded-xl uppercase border-[4px] shadow-[6px_6px_0_rgba(38,27,21,1)] transition-transform flex justify-center !text-center w-full"
            >
              Order Now
            </LiquidButton>
          </Link>
        </motion.div>
      )}
    </motion.nav>
  );
}
