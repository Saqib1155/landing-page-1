import { motion } from 'motion/react';
import { Plus, Star } from 'lucide-react';
import { FoodItem } from '../types';

interface FoodCardProps {
  item: FoodItem;
  key?: any;
}

const FoodCard = ({ item }: FoodCardProps) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-[2rem] p-4 shadow-xl shadow-gray-100/50 hover:shadow-2xl hover:shadow-orange-100 transition-all border border-gray-100 group relative"
    >
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        {item.badge && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-tighter px-2.5 py-1 rounded-md">
            {item.badge}
          </div>
        )}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          <span className="text-[10px] font-bold text-gray-800">4.9</span>
        </div>
      </div>
      
      <div className="px-2 pb-2">
        <span className="text-orange-500 text-[10px] font-bold uppercase tracking-widest block mb-1">
          {item.category}
        </span>
        <h4 className="text-lg font-black text-gray-900 mb-4 group-hover:text-orange-600 transition-colors truncate">
          {item.name}
        </h4>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-black text-gray-900">{item.price}</span>
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="bg-orange-600 hover:bg-orange-700 text-white p-2.5 rounded-xl transition-all shadow-lg shadow-orange-200"
          >
            <Plus size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
