import { motion } from 'motion/react';
import { Apple, PlayCircle, Smartphone } from 'lucide-react';

const AppDownload = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-orange-600 to-yellow-500 rounded-[3rem] p-12 md:p-20 relative overflow-hidden group">
          {/* Decorative shapes */}
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[150%] bg-white/10 skew-x-12 transform group-hover:skew-x-6 transition-transform duration-1000"></div>
          
          <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="inline-block py-1 px-4 rounded-full bg-black/20 text-white text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                Mobile App
              </span>
              <h3 className="text-4xl md:text-6xl font-black text-white leading-[1.1] mb-8 tracking-tighter">
                ORDER FAST & <br /> GET <span className="text-black">EXCLUSIVE</span> <br /> DISCOUNTS
              </h3>
              <p className="text-white/90 text-lg mb-10 max-w-md leading-relaxed">
                Download the BiteDash app today and get 50% off on your first order. 
                Keep track of your delivery in real-time.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="bg-black text-white px-6 py-4 rounded-2xl flex items-center gap-3 transition-transform hover:scale-105">
                  <Apple size={30} fill="currentColor" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold opacity-70 leading-none">Download on</p>
                    <p className="text-lg font-black leading-tight">App Store</p>
                  </div>
                </button>
                
                <button className="bg-white text-black px-6 py-4 rounded-2xl flex items-center gap-3 transition-transform hover:scale-105">
                  <PlayCircle size={30} fill="currentColor" />
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-bold opacity-70 leading-none">Get it on</p>
                    <p className="text-lg font-black leading-tight">Google Play</p>
                  </div>
                </button>
              </div>
            </div>
            
            <div className="relative">
              <motion.div
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="flex items-center justify-center lg:justify-end"
              >
                <div className="relative w-[280px] h-[550px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=1000&auto=format&fit=crop"
                    alt="App Screen"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black h-1/2"></div>
                  <div className="absolute bottom-10 left-6 right-6 text-white text-center">
                    <div className="w-16 h-16 bg-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Smartphone size={24} />
                    </div>
                    <p className="text-sm font-black mb-1 italic">Order in 1-Click</p>
                    <p className="text-[10px] opacity-60">Available on iOS & Android</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
