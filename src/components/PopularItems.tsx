import { POPULAR_ITEMS } from '../data';
import FoodCard from './FoodCard';

const PopularItems = () => {
  return (
    <section id="popular" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm mb-4">Customer Favorites</h2>
          <h3 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">POPULAR <span className="text-orange-500">ITEMS</span></h3>
          <div className="w-20 h-1.5 bg-orange-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {POPULAR_ITEMS.slice(0, 8).map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="border-2 border-gray-900 hover:bg-gray-900 hover:text-white text-gray-900 px-10 py-4 rounded-full font-black text-sm uppercase tracking-widest transition-all">
            Browse Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularItems;
