import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORIES, POPULAR_ITEMS } from '../data';
import FoodCard from './FoodCard';

const MenuPreview = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All' 
    ? POPULAR_ITEMS 
    : POPULAR_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm mb-4">Our Delicious Menu</h2>
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-8">TASTE THE <span className="text-orange-500">GOODNESS</span></h3>
          
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                  activeCategory === cat
                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-200 scale-105'
                    : 'bg-white text-gray-800 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-16 bg-white p-8 rounded-[3rem] border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center text-red-600">
              <span className="text-2xl font-black">20%</span>
            </div>
            <div>
              <h4 className="text-xl font-black text-gray-900">First Order Discount</h4>
              <p className="text-gray-500 text-sm">Use code <span className="font-bold text-orange-600">WELCOME20</span> at checkout</p>
            </div>
          </div>
          <button className="bg-gray-900 hover:bg-orange-600 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all flex-shrink-0">
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
