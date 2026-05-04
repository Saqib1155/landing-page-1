import { Send } from 'lucide-react';
import { motion } from 'motion/react';

const Newsletter = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-black rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-[100px]"></div>
          
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <h3 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6 tracking-tighter">
              GET <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400">FLAVORFUL DEALS</span> <br /> 
              IN YOUR INBOX
            </h3>
            <p className="text-gray-400 text-lg mb-10">
              Subscribe to our newsletter and get exclusive weekly coupons 
              never shared anywhere else. No spam, just deliciousness.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 p-2 bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 group focus-within:border-orange-500 transition-colors">
              <input
                type="email"
                placeholder="Your email address..."
                className="flex-grow bg-transparent text-white px-6 py-4 focus:outline-none placeholder:text-gray-600 font-medium"
                required
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-4 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                Join Now <Send size={18} />
              </motion.button>
            </form>
            
            <p className="mt-8 text-xs text-gray-500 font-medium">
              By subscribing, you agree with our <a href="#" className="underline hover:text-orange-500">Terms of Service</a> & <a href="#" className="underline hover:text-orange-500">Privacy Policy</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
