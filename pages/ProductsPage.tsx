
import React from 'react';
import ProductExplorer from '../components/ProductExplorer';
import bigOil from '../assets/products/15ltr.png'
import plasticOil from '../assets/products/5ltr.png'
import oneLtr from '../assets/products/1ltr.png'
import banner from '../assets/products/banner.jpg'

const ProductsPage: React.FC = () => {
  const swadProducts = [
    { name: 'Janpriya oil: 15KG Tin', oldPrice: '3,000', newPrice: '2,650', image: bigOil, type: 'tin' },
    { name: 'Janpriya oil: 5Lt Can Plastic', oldPrice: '1200', newPrice: '900', image: plasticOil, type: 'tin' },
    { name: 'Janpriya oil: 1ltr Bottle', oldPrice: '230', newPrice: '180', image: plasticOil, type: 'tin' },
  ];

  return (
    <div className="bg-[#fef9f1] min-h-screen font-['Poppins']">
      {/* 1. WOODEN SPLIT HERO SECTION */}
      <section className="relative w-full h-[80vh] md:h-screen overflow-hidden flex items-center pt-20">
        {/* Split Wooden Background */}
        <div className="absolute inset-0 z-0 flex">
          <div className="w-full lg:w-1/2 h-full bg-[#f4c430] relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `url(${banner})`, backgroundSize: '400px' }}></div>
            <div className="absolute inset-0 flex">
               {[...Array(10)].map((_, i) => <div key={i} className="h-full w-px bg-black/5 mx-auto"></div>)}
            </div>
          </div>
          <div className="hidden lg:block w-1/2 h-full bg-[#9b111e] relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/wood-pattern.png")', backgroundSize: '400px' }}></div>
            <div className="absolute inset-0 flex">
               {[...Array(10)].map((_, i) => <div key={i} className="h-full w-px bg-black/10 mx-auto"></div>)}
            </div>
          </div>
        </div>

        {/* Floating Elements Layer */}
        <div className="absolute inset-0 z-[1] pointer-events-none">
          <div className="absolute left-[5%] lg:left-[10%] top-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] opacity-90">
             <div className="w-full h-full rounded-full border-[15px] md:border-[30px] border-[#e31e24] flex items-center justify-center relative shadow-2xl">
                <div className="absolute inset-4 md:inset-8 rounded-full border-[8px] md:border-[15px] border-white/40"></div>
                <div className="absolute inset-0 opacity-10">
                   <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                      {[...Array(12)].map((_, i) => <path key={i} d="M50 50 L100 0 L100 100 Z" fill="white" transform={`rotate(${i * 30} 50 50)`} />)}
                   </svg>
                </div>
             </div>
          </div>

          <div className="absolute top-20 right-[5%] lg:right-[15%] hidden md:flex flex-col items-center group">
            <div className="flex space-x-12 mb-[-10px]">
               <div className="w-2 h-12 bg-[#5d4037] rounded-full"></div>
               <div className="w-2 h-12 bg-[#5d4037] rounded-full"></div>
            </div>
            <div className="bg-[#4caf50] p-6 rounded-lg shadow-2xl border-b-8 border-green-800 rotate-[-2deg]">
               <div className="text-[#f1f8e9] font-black text-4xl md:text-5xl leading-none tracking-tighter text-center">100 %<br/>PURE</div>
            </div>
          </div>

          <div className="absolute bottom-[10%] left-[5%] w-32 md:w-56 scale-x-[-1] animate-float">
            <span className="text-7xl md:text-9xl">🥜</span>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-12 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full relative">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <h2 className="font-black text-[50px] md:text-[100px] lg:text-[130px] leading-[0.8] text-white tracking-tighter drop-shadow-[0_8px_0_#9b111e] uppercase wooden-text">JANPRIYA</h2>
            <h2 className="font-black text-[70px] md:text-[130px] lg:text-[180px] leading-[0.8] text-white tracking-tighter drop-shadow-[0_12px_0_#9b111e] uppercase mt-2 wooden-text">OIL</h2>
          </div>
          <div className="lg:col-span-6 h-full flex items-center justify-center lg:justify-end relative pb-20">
            <div className="relative w-full max-w-[540px] mt-16 flex items-end justify-center">
              <img src={bigOil} alt="15KG Tin" className="w-48 md:w-[420px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.6)] z-10" />
              <img src={plasticOil} alt="5L Can" className="absolute left-[-20px] md:left-0 bottom-4 w-32 md:w-[280px] object-contain drop-shadow-2xl z-30 translate-y-4" />
              <div className="absolute right-0 bottom-4 flex items-end space-x-[-20px] z-20 translate-y-8">
                 <img src={oneLtr} alt="1L Bottle" className="w-20 md:w-[140px] object-contain drop-shadow-2xl" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-32 z-40 bg-gradient-to-t from-[#fef9f1] to-transparent pointer-events-none"></div>
      </section>

      {/* 2. SWAD BHARI VARIETY SECTION (New Portion) */}
      <section className="relative py-24 px-4 bg-[#f5f0e1] overflow-hidden">
        {/* Subtle Watermark Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex flex-wrap gap-20 p-20">
          {[...Array(20)].map((_, i) => (
             <span key={i} className="text-9xl transform rotate-12">🥜</span>
          ))}
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          {/* Section Header */}
          <div className="flex justify-center mb-20">
            <div className="bg-[#d6d9c0] px-12 py-3 rounded-full shadow-sm border border-black/5">
              <h2 className="text-[#e31e24] text-3xl md:text-5xl font-bold tracking-tight text-center">
                Swad Bhari Variety
              </h2>
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12">
            {swadProducts.map((product, idx) => (
              <div key={idx} className="flex flex-col items-center group transition-all duration-300">
                {/* Image Container with Backdrop and Plinth */}
                <div className="relative w-full aspect-[4/5] flex items-center justify-center mb-8">
                  {/* Rounded Background Backdrop */}
                  <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[90%] h-[75%] bg-[#dee4e7] rounded-[3rem] z-0 shadow-inner"></div>
                  
                  {/* Leafy Decor */}
                  <div className="absolute left-4 bottom-[25%] z-20 opacity-80 scale-x-[-1] pointer-events-none hidden md:block">
                    <svg width="60" height="120" viewBox="0 0 60 120" className="text-green-700">
                      <path d="M10,120 Q10,60 50,20" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M10,100 L25,90" stroke="currentColor" strokeWidth="2" />
                      <path d="M10,80 L25,70" stroke="currentColor" strokeWidth="2" />
                      <path d="M10,60 L25,50" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>

                  {/* Wooden Plinth / Log Slice */}
                  <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[85%] z-10">
                    <div className="w-full h-12 md:h-16 bg-gradient-to-b from-[#d2b48c] to-[#8b4513] rounded-[100%] shadow-[0_15px_35px_rgba(0,0,0,0.3)] relative overflow-hidden border-t-2 border-white/20">
                       <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] bg-repeat"></div>
                       {/* Bark Texture Layer */}
                       <div className="absolute inset-0 flex">
                          {[...Array(30)].map((_, i) => (
                            <div key={i} className="h-full w-px bg-black/20 mx-auto"></div>
                          ))}
                       </div>
                    </div>
                  </div>

                  {/* Actual Product Image */}
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className={`relative z-20 object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-105 ${
                      product.type === 'tin' ? 'h-[75%]' : product.type === 'can' ? 'h-[65%]' : 'h-[60%]'
                    }`}
                  />
                </div>

                {/* Info Text */}
                <div className="text-center space-y-3">
                  <h3 className="text-gray-900 text-xl md:text-2xl font-bold tracking-tight">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-center space-x-3 text-lg md:text-xl">
                    <span className="text-gray-400 line-through">₹{product.oldPrice}</span>
                    <span className="text-gray-900 font-bold">₹{product.newPrice}</span>
                  </div>
                  {/* Buy Now Button */}
                  <button className="bg-[#e31e24] text-white px-8 py-2.5 rounded-full font-bold text-sm uppercase tracking-wider hover:bg-red-700 transition-all shadow-md active:scale-95">
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRODUCT EXPLORER SECTION */}
      <ProductExplorer />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes float { 0%, 100% { transform: translateY(0) scaleX(-1); } 50% { transform: translateY(-15px) scaleX(-1); } }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .wooden-text { -webkit-text-stroke: 4px #9b111e; }
        @media (max-width: 768px) { .wooden-text { -webkit-text-stroke: 2px #9b111e; } }
      `}} />
    </div>
  );
};

export default ProductsPage;
