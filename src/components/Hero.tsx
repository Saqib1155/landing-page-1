import { motion } from 'motion/react';
import { ChevronRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2000&auto=format&fit=crop"
          alt="Luxury Burger"
          className="w-full h-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-4 rounded-full bg-orange-600 text-white text-xs font-bold uppercase tracking-widest mb-6">
              New Arrival
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-6">
              CRAVING <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">
                SOMETHING
              </span> <br />
              CHEESY?
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              Experience the perfect blend of premium ingredients and secret seasonings. 
              Gourmet burgers delivered to your doorstep in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-full font-black text-lg uppercase tracking-widest transition-all shadow-2xl shadow-orange-900/50 flex items-center justify-center gap-2 group"
              >
                Order Now <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-5 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-orange-600">
                  <Play size={18} fill="currentColor" />
                </div>
                View Menu
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Floating Elements */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 right-[15%] hidden lg:block"
      >
        <div className="w-64 h-64 rounded-full bg-orange-500/20 blur-3xl"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
