
import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';

interface ProductVariant {
  id: string;
  size: string;
  type: string;
  label: string;
  price: number;
  image: string;
  fullName: string;
}


import fiveLtr from '../assets/products/5ltr.png';
import oneLtr from '../assets/products/1ltr.png';
import fifteenKg from '../assets/products/15ltr.png';

const variants: ProductVariant[] = [
  { id: '15kg-tin', size: '15KG', type: '(TIN)', label: '15KG (TIN)', price: 2450, image: fifteenKg, fullName: 'Janpriya Groundnut oil - 15KG TIN' },
  { id: '15kg-plastic', size: '15KG', type: '(PLASTIC)', label: '15KG (PLASTIC)', price: 2400, image: fifteenKg, fullName: 'Janpriya Groundnut oil - 15KG PLASTIC' },
  { id: '15ltr-plastic', size: '15LTR', type: '(PLASTIC)', label: '15LTR (PLASTIC)', price: 2350, image: fifteenKg, fullName: 'Janpriya Groundnut oil - 15LTR PLASTIC' },
  { id: '5ltr-can', size: '5LTR', type: '(CAN)', label: '5LTR (CAN)', price: 950, image: fiveLtr, fullName: 'Janpriya Groundnut oil - 5LTR CAN' },
  { id: '1ltr-bottle', size: '1LTR', type: '(BOTTLE)', label: '1LTR (BOTTLE)', price: 195, image: oneLtr, fullName: 'Janpriya Groundnut oil - 1LTR BOTTLE' },
  { id: '500ml-bottle', size: '500ML', type: '(BOTTLE)', label: '500ML (BOTTLE)', price: 90, image: oneLtr, fullName: 'Janpriya Groundnut oil - 500ML' },
];

const ProductExplorer: React.FC = () => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(variants[5]); // Default to 500ml as in image

  // SVG Peanut Illustration Component
  const PeanutIcon = () => (
    <svg width="120" height="80" viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
      <path d="M40,60 C40,40 60,30 80,30 C100,30 110,50 120,50 C130,50 140,30 160,30 C180,30 200,40 200,60 C200,80 180,90 160,90 C140,90 130,70 120,70 C110,70 100,90 80,90 C60,90 40,80 40,60" stroke="#3d442a" strokeWidth="2" />
      <path d="M50,70 Q70,50 90,70 T130,70" stroke="#3d442a" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="75" cy="65" r="8" fill="#5c6340" opacity="0.1" />
      <circle cx="145" cy="55" r="10" fill="#5c6340" opacity="0.1" />
    </svg>
  );

  return (
    <section id="products" className="bg-[#fef9f1] py-20 px-4 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-bold text-[#e31e24] mb-2 tracking-tight">
            One Taste, One Trust
          </h2>
          <p className="text-[#f67272] text-2xl font-medium">
            Every Size, Every Pack
          </p>
        </div>

        {/* Product Selection Row */}
        <div className="relative mb-16">
          {/* Subtle Dotted Path */}
          <div className="absolute top-1/2 left-0 right-0 h-px border-t-2 border-dotted border-gray-300 -translate-y-12 z-0 hidden md:block"></div>
          
          <div className="relative z-10 flex flex-wrap justify-center items-start gap-8 md:gap-4">
            {variants.map((variant) => (
              <button
                key={variant.id}
                onClick={() => setSelectedVariant(variant)}
                className="flex flex-col items-center group transition-all duration-300"
              >
                {/* Circle Background */}
                <div className={`relative w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center transition-all duration-500 mb-4 ${
                  selectedVariant.id === variant.id 
                    ? 'bg-[#ffe4e1] scale-110 shadow-lg ring-2 ring-[#f67272]/20' 
                    : 'bg-[#ffe4e1]/40 hover:bg-[#ffe4e1] hover:scale-105'
                }`}>
                  <img 
                    src={variant.image} 
                    alt={variant.label} 
                    className={`h-2/3 object-contain transition-transform duration-500 ${
                      selectedVariant.id === variant.id ? 'scale-110' : 'grayscale-[20%]'
                    }`}
                  />
                </div>
                {/* Labels */}
                <div className="text-center">
                  <div className="font-black text-gray-800 text-lg leading-tight">
                    {variant.size}
                  </div>
                  <div className="text-gray-500 text-xs font-bold mt-0.5">
                    {variant.type}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Details Section */}
        <div className="text-center flex flex-col items-center">
          <h3 className="text-2xl md:text-4xl font-bold text-[#e31e24] mb-4">
            {selectedVariant.fullName}
          </h3>

          <div className="flex items-center justify-center space-x-4 md:space-x-12 mb-8">
            {/* Left Peanut */}
            <div className="hidden sm:block">
              <PeanutIcon />
            </div>

            {/* Price & Button Container */}
            <div className="flex flex-col items-center">
              <div className="text-6xl md:text-7xl font-black text-[#e31e24] mb-6">
                ₹{selectedVariant.price}
              </div>
              <button className="bg-[#f67272] text-white px-10 py-3 rounded-2xl font-bold text-xl hover:bg-[#e31e24] transition-all shadow-lg active:scale-95">
                Add to Cart
              </button>
            </div>

            {/* Right Peanut */}
            <div className="hidden sm:block scale-x-[-1]">
              <PeanutIcon />
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .container {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}} />
    </section>
  );
};

export default ProductExplorer;
