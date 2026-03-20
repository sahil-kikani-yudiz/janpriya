
import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface HeaderProps {
  onOpenCart?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCart }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About us', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact us', href: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-md shadow-md py-2' 
        : 'bg-transparent py-4'
    }`}>
      <div className="container mx-auto px-4 md:px-12 flex justify-between items-center">
        {/* Branding Logo */}
        <Link to="/" className="flex items-center">
          <div className="relative cursor-pointer">
            <div className="bg-white p-1 rounded-lg shadow-xl border-2 border-yellow-600/20">
              <div className="bg-[#e31e24] text-white px-3 py-1 text-center rounded-md">
                <div className="text-[12px] font-bold leading-tight">જનપ્રિય</div>
                <div className="text-lg font-black tracking-tighter">JANPRIYA</div>
              </div>
              <div className="text-[#e31e24] text-[8px] text-center font-bold tracking-[0.1em] mt-0.5 uppercase">
                સીંગતેલ
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-bold transition-all ${
                  isActive 
                    ? 'bg-red-600 text-white px-4 py-1.5 rounded-full shadow-lg' 
                    : isScrolled ? 'text-gray-800' : 'text-white hover:text-red-200'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Cart Button */}
        <div className="flex items-center space-x-4">
          <button 
            onClick={onOpenCart}
            className="bg-red-600 text-white flex items-center space-x-2 px-5 py-2 rounded-lg hover:bg-red-700 transition-all shadow-lg font-bold text-sm"
          >
            <span>My Cart</span>
            <ShoppingCart size={18} />
          </button>
          
          <button 
            className={`md:hidden ${isScrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-xl absolute top-full left-0 right-0 p-6 flex flex-col space-y-4 border-t">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-gray-800 font-bold text-lg border-b border-gray-100 pb-2"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
