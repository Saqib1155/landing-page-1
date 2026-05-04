import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-gray-900 pt-24 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <span className="text-3xl font-black italic tracking-tighter text-white mb-8 block">
              BITE<span className="text-orange-500">DASH</span>
            </span>
            <p className="text-gray-400 mb-8 max-w-xs leading-relaxed">
              Bringing the world's most delicious gourmet fast food straight to your table. 
              Quality ingredients, fast delivery, and unbeatable taste.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-orange-600 hover:border-orange-600 transition-all transform hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black text-lg mb-8 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Our Menu', 'Latest Deals', 'Locations'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-lg mb-8 uppercase tracking-widest">Support</h4>
            <ul className="space-y-4">
              {['Contact Us', 'Help Center', 'Privacy Policy', 'Terms of Use', 'Returns & Refunds'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors flex items-center gap-2 group">
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black text-lg mb-8 uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-600/20 flex items-center justify-center text-orange-500 flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  123 Flavor Street, Foodie District,<br />Gourmet City, 56789
                </p>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-600/20 flex items-center justify-center text-orange-500 flex-shrink-0">
                  <Phone size={18} />
                </div>
                <p className="text-gray-400 text-sm font-bold">+1 (234) 567-890</p>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-600/20 flex items-center justify-center text-orange-500 flex-shrink-0">
                  <Mail size={18} />
                </div>
                <p className="text-gray-400 text-sm">hello@bitedash.com</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-xs">
            © {currentYear} BiteDash. All rights reserved. Designed with ❤️ for food lovers.
          </p>
          <div className="flex gap-6">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" 
              alt="Visa" 
              className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" 
              alt="Mastercard" 
              className="h-6 opacity-30 grayscale hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" 
              alt="PayPal" 
              className="h-4 opacity-30 grayscale hover:grayscale-0 transition-all"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
