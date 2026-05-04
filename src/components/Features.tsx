import { Ship, Clock, Utensils, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const Features = () => {
  const features = [
    {
      icon: <Ship size={32} className="text-orange-600" />,
      title: "Fast Delivery",
      description: "Get your food delivered to your home in less than 30 minutes, keeping it fresh and hot."
    },
    {
      icon: <Utensils size={32} className="text-orange-600" />,
      title: "Fresh Ingredients",
      description: "We use only the finest, freshest locally sourced ingredients in every dish we serve."
    },
    {
      icon: <ShieldCheck size={32} className="text-orange-600" />,
      title: "Hygienic Cooking",
      description: "Our kitchens follow world-class hygiene standards to ensure your food is safe and clean."
    },
    {
      icon: <Clock size={32} className="text-orange-600" />,
      title: "Open 24/7",
      description: "Cravings don't have a schedule. We are here for you all day and all night, every single day."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gray-900 text-white overflow-hidden relative">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-orange-500 font-bold uppercase tracking-[0.2em] text-sm mb-4">The BiteDash Way</h2>
            <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8">WHY CHOOSE <span className="text-orange-500 text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">OUR FOOD?</span></h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              We aren't just making fast food; we're crafting experiences. Every bite is designed to be a festival of flavors that you'll remember long after you've finished.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 5 }}
                  className="flex flex-col"
                >
                  <div className="mb-4 bg-orange-500/10 w-16 h-16 rounded-2xl flex items-center justify-center border border-orange-500/20">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <motion.div
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-10 border-2 border-dashed border-orange-500/20 rounded-full"
            ></motion.div>
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-orange-900/20">
              <img
                src="https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=1000&auto=format&fit=crop"
                alt="Cooking"
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl">
                <p className="text-white font-bold italic text-lg leading-tight">
                  "Simply the best fast food experience I've had in years. The quality is unmatched."
                </p>
                <p className="text-orange-500 text-sm font-bold mt-4">— Chef Ramsay (Verified)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
