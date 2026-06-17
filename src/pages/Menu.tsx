import { motion } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import LiquidButton from '../components/LiquidButton';

const MENU_CATEGORIES = [
  {
    title: 'Bigtime Burgers',
    subtitle: 'Premium Flavors. Buy 1 Take 1.',
    items: [
      { id: 1, name: 'Black Pepper Burger', price: '₱105', desc: 'Premium beef patty with a distinct, savory black pepper sauce.', img: '/layers-burger.png' },
      { id: 2, name: 'Bacon Cheese Burger', price: '₱110', desc: 'Premium patty topped with cheese and a large strip of bacon.', img: '/layers-burger.png' },
      { id: 3, name: 'Beef Shawarma Burger', price: '₱115', desc: 'Garlic dressing, special chili-cheese sauce, and fresh veggies.', img: '/layers-burger.png' },
      { id: 4, name: 'Steakburger', price: '₱125', desc: '100% all-beef patty, American-style cheese, honey-roasted onions.', img: '/layers-burger.png' },
      { id: 5, name: 'Crispy Chicken Chimichurri', price: '₱115', desc: 'Spicy chimichurri, roasted mushrooms, and pickled onions.', img: '/layers-burger.png' },
      { id: 6, name: 'Roasted Sesame Chicken', price: '₱110', desc: 'Flavored with Japanese-style roasted sesame dressing.', img: '/layers-burger.png' },
      { id: 7, name: 'Sisig Burger', price: '₱105', desc: 'Sizzly, mildly spicy, and crispy patty inspired by classic sisig.', img: '/layers-burger.png' },
      { id: 8, name: '50/50 Veggie Chicken', price: '₱100', desc: 'Lighter option featuring chicken patties mixed with fresh vegetables.', img: '/layers-burger.png' },
    ]
  },
  {
    title: 'Sulit Burgers',
    subtitle: 'Classic Value. Buy 1 Take 1.',
    items: [
      { id: 9, name: 'Minute Burger', price: '₱45', desc: 'Our signature classic beef patty.', img: '/layers-burger.png' },
      { id: 10, name: 'Double Minute', price: '₱65', desc: 'The classic burger with double patties.', img: '/layers-burger.png' },
      { id: 11, name: 'Cheesy Burger', price: '₱55', desc: 'The classic patty topped with melted cheese.', img: '/layers-burger.png' },
      { id: 12, name: 'Double Cheesy', price: '₱75', desc: 'Double beef patties layered with cheese.', img: '/layers-burger.png' },
      { id: 13, name: 'Chili Cheesy', price: '₱59', desc: 'A spicy and cheesy variation of our classic patty.', img: '/layers-burger.png' },
    ]
  },
  {
    title: 'Chicken Time',
    subtitle: 'Crispy Classics. Buy 1 Take 1.',
    items: [
      { id: 14, name: 'Chicken Time Burger', price: '₱55', desc: 'Our standard crispy chicken burger.', img: '/layers-burger.png' },
      { id: 15, name: 'Double Chicken Time', price: '₱75', desc: 'The standard chicken burger with double patties.', img: '/layers-burger.png' },
      { id: 16, name: 'Chicken with Cheese', price: '₱65', desc: 'The classic chicken burger topped with cheese.', img: '/layers-burger.png' },
    ]
  }
];

export default function Menu() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-brand-white pt-28 sm:pt-36 pb-32 relative">
      <motion.div 
        className="fixed bottom-8 right-8 z-[100] bg-brand-orange text-brand-white p-4 rounded-full shadow-[6px_6px_0_rgba(38,27,21,1)] cursor-pointer hover:-translate-y-1 hover:shadow-[10px_10px_0_rgba(38,27,21,1)] transition-all flex items-center justify-center border-[4px] border-brand-dark"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <ShoppingCart size={32} strokeWidth={2.5} />
        {cartCount > 0 && (
          <div className="absolute -top-3 -right-3 bg-brand-yellow text-brand-dark font-modak text-2xl w-8 h-8 rounded-full flex items-center justify-center border-[3px] border-brand-dark pt-1">
            {cartCount}
          </div>
        )}
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-brand-orange text-[clamp(3rem,10vw,6rem)] leading-[0.8] font-modak uppercase text-stroke-dark-sm drop-shadow-md"
          >
            OUR MENU
          </motion.h1>
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-brand-dark font-mouse text-2xl sm:text-4xl mt-6 uppercase"
          >
            Buy 1 Take 1 Everyday.
          </motion.p>
        </div>

        <div className="space-y-24">
          {MENU_CATEGORIES.map((category, catIndex) => (
            <div key={category.title}>
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                className="mb-10 text-center sm:text-left border-b-4 border-brand-orange/20 pb-4"
              >
                <h2 className="font-modak text-[3rem] sm:text-[4rem] text-brand-dark leading-[0.8] tracking-wide mb-2">{category.title}</h2>
                <p className="font-mouse text-2xl sm:text-3xl text-brand-orange uppercase tracking-wider">{category.subtitle}</p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {category.items.map((burger, itemIndex) => (
                  <motion.div
                    key={burger.id}
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: itemIndex * 0.05 }}
                    className="group bg-[#fff9f0] border-[4px] border-brand-dark rounded-[2rem] p-6 flex flex-col items-center text-center shadow-[6px_6px_0_rgba(38,27,21,1)] hover:shadow-[10px_10px_0_rgba(255,95,0,1)] hover:-translate-y-2 transition-all duration-300"
                  >
                    <div className="w-40 h-40 mb-6 relative flex items-center justify-center">
                      <div className="absolute inset-0 bg-brand-yellow rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 origin-center opacity-50"></div>
                      <img 
                        src={burger.img} 
                        alt={burger.name} 
                        className="w-[120%] max-w-[150%] object-contain drop-shadow-[0_10px_15px_rgba(0,0,0,0.3)] group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 relative z-10"
                      />
                    </div>
                    
                    <h3 className="font-modak text-3xl text-brand-orange leading-[1] mb-2">{burger.name}</h3>
                    <p className="font-mouse text-2xl text-brand-dark/80 mb-4">{burger.desc}</p>
                    
                    <div className="mt-auto w-full flex items-center justify-between pt-4 border-t-2 border-brand-dark/10">
                      <span className="font-modak text-2xl sm:text-3xl text-brand-dark">{burger.price}</span>
                      <div onClick={handleAddToCart}>
                        <LiquidButton 
                          className="!py-2 !px-4 text-xl sm:text-2xl border-[3px] shadow-[3px_3px_0_rgba(38,27,21,1)]"
                          hoverColorClass="bg-brand-orange"
                          hoverTextColorClass="text-brand-white"
                        >
                          ADD
                        </LiquidButton>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
