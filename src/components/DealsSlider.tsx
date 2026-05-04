import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import { motion } from 'motion/react';
import { DEALS } from '../data';
import { ShoppingBag } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const DealsSlider = () => {
  return (
    <section id="deals" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-orange-600 font-bold uppercase tracking-[0.2em] text-sm mb-2">Exclusive Offers</h2>
            <h3 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">FEATURED <span className="text-orange-500">DEALS</span></h3>
          </div>
          <p className="text-gray-500 max-w-md">
            Don't miss out on these delicious combos. Available for a limited time only at BiteDash.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-16"
        >
          {DEALS.map((deal) => (
            <SwiperSlide key={deal.id}>
              <motion.div
                whileHover={{ y: -10 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-xl border border-gray-100 h-full group transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
                    {deal.tag}
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-black text-gray-900 mb-2 leading-tight group-hover:text-orange-600 transition-colors">
                    {deal.title}
                  </h4>
                  <p className="text-gray-500 mb-6 text-sm">
                    {deal.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-orange-600">{deal.price}</span>
                    <button className="bg-gray-900 hover:bg-orange-600 text-white w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shadow-lg shadow-gray-200">
                      <ShoppingBag size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default DealsSlider;
