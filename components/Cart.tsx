
import React from 'react';
import { X, User, Phone, ChevronLeft, ChevronRight, Minus, Plus } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-[#fef9f1] h-full shadow-2xl flex flex-col font-['Poppins']">
        {/* Header */}
        <div className="px-8 pt-10 pb-6 flex justify-between items-end border-b border-gray-900/10">
          <h2 className="text-4xl font-normal tracking-tight">Cart</h2>
          <button onClick={onClose} className="p-1 hover:rotate-90 transition-transform">
            <X size={28} strokeWidth={1.5} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-grow overflow-y-auto px-8 py-8 space-y-12">
          {/* Cart Item */}
          <div className="flex space-x-4 items-start">
            <div className="w-28 h-28 bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden flex items-center justify-center p-2">
               <img src="input_file_2.png" alt="15 Kg Tin" className="h-full object-contain" />
            </div>
            <div className="flex-grow space-y-2">
              <h3 className="text-xl font-medium text-gray-900">15 Kg Tin Janpriya Oil</h3>
              <p className="text-gray-500 font-medium">₹ 2650 x 2</p>
              
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center border-2 border-black rounded-sm overflow-hidden h-10">
                  <button className="px-3 hover:bg-black/5 transition-colors h-full">
                    <Minus size={16} />
                  </button>
                  <span className="px-4 font-bold text-lg border-x-2 border-black h-full flex items-center">2</span>
                  <button className="px-3 hover:bg-black/5 transition-colors h-full">
                    <Plus size={16} />
                  </button>
                </div>
                <button className="text-sm font-medium border-b border-black text-gray-700 pb-0.5">
                  Remove
                </button>
              </div>
            </div>
          </div>

          {/* Add More Section */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-2xl font-medium">Add More</h3>
              <div className="flex space-x-2">
                <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                  <ChevronLeft size={20} />
                </button>
                <button className="w-8 h-8 rounded-full border border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors">
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Suggestion 1 */}
              <div className="space-y-3">
                <div className="aspect-square bg-white rounded-lg border border-gray-100 p-2 flex items-center justify-center shadow-sm">
                  <img src="input_file_2.png" alt="15 Ltr Plastic" className="h-full object-contain" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-snug">15 Ltr Plastic Janpriya Oil</p>
                  <p className="text-sm text-gray-500">₹2450</p>
                  <button className="text-xs font-bold border-b border-black pb-0.5 uppercase tracking-wider">
                    + Add to Cart
                  </button>
                </div>
              </div>

              {/* Suggestion 2 */}
              <div className="space-y-3">
                <div className="aspect-square bg-white rounded-lg border border-gray-100 p-2 flex items-center justify-center shadow-sm">
                  <img src="input_file_1.png" alt="5 Ltr Plastic" className="h-full object-contain" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-snug">5 Ltr Plastic Janpriya Oil</p>
                  <p className="text-sm text-gray-500">₹900</p>
                  <button className="text-xs font-bold border-b border-black pb-0.5 uppercase tracking-wider">
                    + Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer / Checkout */}
        <div className="p-8 space-y-6 border-t border-gray-900/10">
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Your Name" 
                className="w-full bg-white/50 border-2 border-black rounded-full py-3 pl-10 pr-4 text-xs font-medium placeholder:text-gray-400 focus:outline-none"
              />
            </div>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="tel" 
                placeholder="Phone Number" 
                className="w-full bg-white/50 border-2 border-black rounded-full py-3 pl-10 pr-4 text-xs font-medium placeholder:text-gray-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-between items-center px-2">
            <span className="text-2xl font-medium">Total:</span>
            <span className="text-3xl font-black">₹5300</span>
          </div>

          <button className="w-full border-2 border-black text-black font-medium py-4 rounded-3xl text-lg uppercase tracking-widest hover:bg-black hover:text-white transition-all active:scale-95">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
