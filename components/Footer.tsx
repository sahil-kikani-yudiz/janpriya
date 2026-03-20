
import React from 'react';
import { Instagram, Facebook, Youtube, MapPin, Phone, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#f67272] text-white">
      {/* Top Decorative Border Bars */}
      <div className="w-full h-4 bg-[#c2cc9d]"></div>
      <div className="w-full h-1 bg-[#fdf9f0]/20"></div>

      <div className="container mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-24">
          
          {/* Logo & Description Section */}
          <div className="space-y-6">
            <div className="w-32 h-auto">
              <div className="relative bg-white p-2 rounded-lg shadow-lg border-2 border-red-600 inline-block">
                <div className="bg-red-600 text-white px-3 py-1 text-center rounded-sm">
                  <div className="text-[10px] font-bold leading-tight">જનપ્રિય</div>
                  <div className="text-sm font-black tracking-tighter">JANPRIYA</div>
                </div>
                <div className="text-red-700 text-[8px] text-center font-bold tracking-[0.1em] mt-0.5 uppercase">
                  Groundnut Oil
                </div>
              </div>
            </div>
            
            <p className="text-sm md:text-base leading-relaxed max-w-sm font-medium">
              At Janpriya, we started this journey to bring real, pure groundnut oil to your kitchen.<br />
              From our family to yours - taste, trust, and health in every drop.
            </p>
            
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Instagram size={24} strokeWidth={1.5} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Facebook size={24} strokeWidth={1.5} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Youtube size={24} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold tracking-wide">Navigation</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <ul className="space-y-4">
                <li>
                  <Link to="/" className="flex items-center space-x-2 text-sm md:text-base font-medium hover:underline">
                    <ChevronRight size={14} className="text-white/70" />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="flex items-center space-x-2 text-sm md:text-base font-medium hover:underline">
                    <ChevronRight size={14} className="text-white/70" />
                    <span>About us</span>
                  </Link>
                </li>
                <li>
                  <Link to="/products" className="flex items-center space-x-2 text-sm md:text-base font-medium hover:underline">
                    <ChevronRight size={14} className="text-white/70" />
                    <span>Products</span>
                  </Link>
                </li>
              </ul>
              <ul className="space-y-4">
                <li>
                  <Link to="/faq" className="flex items-center space-x-2 text-sm md:text-base font-medium hover:underline">
                    <ChevronRight size={14} className="text-white/70" />
                    <span>FAQ</span>
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="flex items-center space-x-2 text-sm md:text-base font-medium hover:underline">
                    <ChevronRight size={14} className="text-white/70" />
                    <span>Contact us</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Info Section */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold tracking-wide">Contact info</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-white/20 p-2 rounded-full mt-1">
                  <MapPin size={20} />
                </div>
                <div className="text-sm md:text-base leading-relaxed">
                  <span className="font-bold block">Factory outlet:</span>
                  Janpriya Mini oil mill<br />
                  Opp. Green Village Garden Restaurant,<br />
                  Kolki road, Upleta-360490
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-white/20 p-2 rounded-full">
                  <Phone size={20} />
                </div>
                <div className="text-sm md:text-base">
                  <span className="font-bold block">Phone:</span>
                  9328328017
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Bottom thin line */}
      <div className="w-full h-[1px] bg-black/10"></div>
    </footer>
  );
};

export default Footer;
