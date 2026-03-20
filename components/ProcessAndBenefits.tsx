
import React from 'react';
import fifteenKg from '../assets/products/15ltr.png';
import farming from '../assets/home/farming.png';
import cleaning from '../assets/home/cleaning.png';
import peeling from '../assets/home/pealing.png';
import oilPressing from '../assets/home/oilPressing.png';
import clothFiltering from '../assets/home/filtering.png';
import packing from '../assets/home/package.png';
import delivery from '../assets/home/delivery-man.png';

const ProcessAndBenefits: React.FC = () => {
  const steps = [
    { label: 'Farming', icon: farming, position: 'bottom' },
    { label: 'Cleaning', icon: cleaning, position: 'top' },
    { label: 'Peeling', icon: peeling, position: 'bottom' },
    { label: 'Oil Pressing', icon: oilPressing, position: 'top' },
    { label: 'Cloth Filtering', icon: clothFiltering, position: 'bottom' },
    { label: 'Packing', icon: packing, position: 'top' },
    { label: 'Delivery', icon: delivery, position: 'bottom' },
  ];

  const benefitsLeft = [
    { id: '01', text: 'Reduces Risk of Heart Attack' },
    { id: '02', text: 'Good for Diabetic People' },
    { id: '03', text: 'No Chemicals, No Toxins' },
    { id: '04', text: 'Controls Bad Cholesterol' },
  ];

  const benefitsRight = [
    { id: '05', text: 'Keeps Skin Healthy & Glowing' },
    { id: '06', text: 'Supports Weight Loss' },
    { id: '07', text: 'Perfect for Deep Frying' },
    { id: '08', text: 'Boosts Brain Power' },
  ];

  return (
    <section className="bg-[#fef9f1] py-24 overflow-hidden relative">
      {/* Topographic Background Pattern */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none z-0 overflow-hidden">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute top-0 left-0 scale-150 rotate-12">
          <path d="M0,100 Q150,50 300,100 T600,100 T900,100" fill="none" stroke="#8B4513" strokeWidth="1" />
          <path d="M0,150 Q200,80 400,150 T800,150 T1200,150" fill="none" stroke="#8B4513" strokeWidth="1" />
          <path d="M0,200 Q250,110 500,200 T1000,200 T1500,200" fill="none" stroke="#8B4513" strokeWidth="1" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Process Section Header */}
        <div className="text-center mb-32">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 tracking-tight mb-4">
            “Har Boond Mein <span className="text-red-600">Bharosa</span>, Har Kadam Mein <span className="text-red-600">Shuddhata</span>”
          </h2>
          <p className="text-gray-500 text-xl font-medium">Every drop is built on trust. Every step ensures purity.</p>
        </div>

        {/* Process Flow - Precise Snake Design */}
        <div className="relative max-w-7xl mx-auto mb-52 min-h-[450px] flex items-center justify-center">
          
          {/* SVG Background Layer for the Red Connection Tube */}
          <div className="absolute inset-0 hidden lg:block pointer-events-none">
            <svg viewBox="0 0 1200 400" className="w-full h-full drop-shadow-[0_8px_15px_rgba(220,38,38,0.3)]">
              {/* The Thick Red Connector Tube */}
              <path 
                d="M100,270 C160,270 190,130 250,130 C310,130 340,270 400,270 C460,270 490,130 550,130 C610,130 640,270 700,270 C760,270 790,130 850,130 C910,130 940,270 1000,270 C1060,270 1090,130 1150,130" 
                stroke="#DC2626" 
                strokeWidth="64" 
                fill="none" 
                strokeLinecap="round" 
              />
              {/* Inner Glossy Channel Line */}
              <path 
                d="M100,270 C160,270 190,130 250,130 C310,130 340,270 400,270 C460,270 490,130 550,130 C610,130 640,270 700,270 C760,270 790,130 850,130 C910,130 940,270 1000,270 C1060,270 1090,130 1150,130" 
                stroke="white" 
                strokeWidth="12" 
                fill="none" 
                strokeLinecap="round" 
                className="opacity-20"
              />
            </svg>
          </div>

          {/* Interactive Step Items */}
          <div className="relative z-10 w-full flex flex-wrap lg:flex-nowrap justify-between items-center gap-y-16 lg:gap-0 px-12">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col items-center flex-1 transition-transform duration-500 hover:scale-110 ${
                  step.position === 'top' ? 'lg:-translate-y-[70px]' : 'lg:translate-y-[70px]'
                }`}
              >
                {/* Top Label (only for bottom-aligned nodes) */}
                {step.position === 'top' && (
                  <span className="mb-10 font-bold text-gray-800 text-xl tracking-tight order-first">
                    {step.label}
                  </span>
                )}
                
                {/* The Node: White Circle with Red Border */}
                <div className="relative group">
                  {/* Outer shadow bubble */}
                  <div className="absolute inset-0 bg-red-600 rounded-full scale-125 blur-sm opacity-20 -z-10"></div>
                  
                  {/* The actual node circle */}
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white flex items-center justify-center z-20 shadow-[0_10px_25px_rgba(0,0,0,0.15)] border-4 border-red-50 relative">
                     {/* The icon */}
                     <span className="text-4xl md:text-5xl p-8 group-hover:scale-110 transition-transform duration-300">
                        <img src={step.icon} alt={step.label} className="w-full h-full object-contain" />
                     </span>
                  </div>
                </div>

                {/* Bottom Label (only for top-aligned nodes) */}
                {step.position === 'bottom' && (
                  <span className="mt-10 font-bold text-gray-800 text-xl tracking-tight">
                    {step.label}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Highlight Box */}
        <div className="max-w-4xl mx-auto bg-[#f67272] rounded-[40px] p-10 md:p-16 text-white text-center shadow-[0_30px_60px_rgba(239,68,68,0.3)] mb-48 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-8 relative z-10">Why Choose Us?</h2>
          <p className="text-xl md:text-2xl leading-relaxed opacity-95 font-medium relative z-10">
            At Janpriya Oil, we believe purity is non-negotiable. That's why we use only G20-grade groundnuts, crushed using traditional methods and triple-filtered through cotton cloth to retain their natural flavor and nutrition. Every drop of our oil is 100% pure, chemical-free, and tested in government-approved labs - ensuring complete safety and trust. We take pride in delivering oil that's not just tasty, but also healthy and honest - made with care, from our family to yours.
          </p>
        </div>

        {/* Health Benefits Header */}
        <div className="text-center mb-28">
          <h2 className="text-4xl md:text-7xl font-black text-red-600 uppercase tracking-tighter leading-none mb-6">SAY NO TO REFINED OIL</h2>
          <p className="text-green-800 text-xl md:text-3xl font-bold uppercase tracking-[0.3em]">CHOOSE GROUNDNUT GOODNESS</p>
        </div>

        {/* Health Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-7xl mx-auto px-4">
          <div className="lg:col-span-3 space-y-16">
            {benefitsLeft.map((benefit) => (
              <div key={benefit.id} className="flex flex-col items-end text-right group cursor-default">
                <div className="flex items-center space-x-6 mb-2">
                  <span className="text-gray-900 text-7xl font-black group-hover:opacity-80 transition-opacity leading-none">{benefit.id}</span>
                  <h4 className="text-gray-800 font-bold text-xl md:text-2xl leading-[1.2] max-w-[200px]">{benefit.text}</h4>
                </div>
                <div className="w-16 h-1 bg-red-100 rounded-full group-hover:w-full group-hover:bg-red-500 transition-all duration-500"></div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 flex justify-center relative">
            <div className="absolute inset-0 bg-red-600/5 blur-[120px] rounded-full scale-125 pointer-events-none"></div>
            <img 
              src={fifteenKg} 
              alt="Janpriya 15KG Tin" 
              className="relative z-10 w-full max-w-[480px] h-auto object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.18)] hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute -bottom-12 right-1/4 z-20 flex flex-col items-center bg-white p-5 rounded-[2.5rem] shadow-2xl border border-red-50 rotate-6 hover:rotate-0 transition-transform cursor-pointer">
              <span className="text-4xl">🥜</span>
              <span className="text-[10px] font-black text-red-600 uppercase mt-2 tracking-[0.2em]">Purity Tested</span>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-16">
            {benefitsRight.map((benefit) => (
              <div key={benefit.id} className="flex flex-col items-start text-left group cursor-default">
                <div className="flex items-center space-x-6 mb-2">
                  <span className="text-gray-900 text-7xl font-black group-hover:opacity-80 transition-opacity leading-none">{benefit.id}</span>
                  <h4 className="text-gray-800 font-bold text-xl md:text-2xl leading-[1.2] max-w-[200px]">{benefit.text}</h4>
                </div>
                <div className="w-16 h-1 bg-red-100 rounded-full group-hover:w-full group-hover:bg-red-500 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessAndBenefits;
