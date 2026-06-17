import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import WavyDivider from './WavyDivider';
import LiquidButton from './LiquidButton';

export default function CTA() {
  return (
    <section className="relative h-fit min-h-[90svh] w-full pt-16 sm:pt-36 pb-20 sm:pb-48 bg-brand-white overflow-hidden flex flex-col justify-center z-30">
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center px-4 sm:px-6 mt-4 lg:mt-0 gap-6 lg:gap-16 relative z-20">
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left gap-3 lg:gap-5 order-2 lg:order-1">
          <p className="text-brand-orange -rotate-6 uppercase text-stroke-yellow font-modak text-[10vw] sm:text-5xl lg:text-6xl w-full">FEEL IT</p>
          <h2 className="text-brand-orange text-stroke-dark heading300 text-[clamp(2.5rem,10vw,7.5rem)] leading-[0.8] font-modak uppercase mb-2 lg:mb-2 text-center lg:text-left">
            FEEL THE<br/>CHANGE
          </h2>
          <p className="text-base sm:text-2xl lg:text-3xl text-brand-dark font-mouse leading-[1.1] max-w-xl px-2 sm:px-0">
            Smashed for the bold, built for the hungry. Dive into a legendary craft experience where every crispy edge and juicy layer rules.
          </p>
          <Link to="/menu">
            <LiquidButton 
              baseClass="bg-brand-orange text-brand-white border-brand-dark"
              hoverTextColorClass="text-brand-dark"
              className="font-mouse text-lg sm:text-3xl lg:text-4xl px-4 lg:px-12 py-2 lg:py-4 border-[3px] lg:border-[5px] hover:scale-105 transition-transform shadow-[4px_4px_0_rgba(38,27,21,1)] lg:shadow-[8px_8px_0_rgba(38,27,21,1)] uppercase rounded-xl sm:rounded-2xl mt-2 sm:mt-4 drop-shadow-xl inline-block w-fit"
            >
              Order Now
            </LiquidButton>
          </Link>
        </div>
        <div className="w-full max-w-[350px] sm:max-w-[450px] lg:max-w-none lg:w-[55%] flex justify-center relative mt-2 lg:mt-0 order-1 lg:order-2">
          <img src="/customer.png" className="w-full sm:w-[90%] lg:w-[100%] xl:w-[110%] rounded-[3rem] lg:rounded-[4rem] shadow-[15px_15px_0_rgba(255,95,0,1)] lg:shadow-[20px_20px_0_rgba(255,95,0,1)] border-[6px] lg:border-[10px] border-brand-yellow rotate-3 hover:rotate-0 transition-transform duration-500" />
        </div>
      </div>
    </section>
  );
}
