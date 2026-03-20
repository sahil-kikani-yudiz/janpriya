
import React, { useState } from 'react';
import { ArrowRight, Phone, Plus, Minus } from 'lucide-react';
import bigOil from '../assets/products/15ltr.png'
import plasticOil from '../assets/products/5ltr.png'
import oneLtr from '../assets/products/1ltr.png'
const FAQPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('About the Groundnuts & Oil');
  const [expandedItems, setExpandedItems] = useState<number[]>([0, 1, 2, 3, 4]); // Start with first few expanded as per image

  const categories = [
    'About the Groundnuts & Oil',
    'Storage & Shelf Life',
    'Testing & Quality Assurance',
    'Ordering & Delivery',
    'Support & Policies'
  ];

  const faqs = [
    { 
      q: "Which variety of groundnuts do you use?", 
      a: "We use G20-grade groundnuts, known for their high oil content and rich flavor.",
      cat: "About the Groundnuts & Oil"
    },
    { 
      q: "When are the groundnuts harvested?", 
      a: "We use fresh groundnuts from the November-January harvest season for best quality.",
      cat: "About the Groundnuts & Oil"
    },
    { 
      q: "Is the oil cold-pressed or traditional?", 
      a: "We use a traditional low-temperature crushing method (not cold-pressed) to preserve aroma and nutrients.",
      cat: "About the Groundnuts & Oil"
    },
    { 
      q: "Is your oil refined or unrefined?", 
      a: "Our oil is unrefined, with no chemicals, preservatives, or artificial colours, and is triple-filtered for purity.",
      cat: "About the Groundnuts & Oil"
    },
    { 
      q: "What is the shelf life of Janpriya Oil?", 
      a: "Janpriya oil stays fresh and nutritious for up to 2 years due to our natural cloth-filtration process.",
      cat: "Storage & Shelf Life"
    },
    { 
      q: "Is there a best time to buy?", 
      a: "While we provide quality oil year-round, purchasing right after the harvest season (January onwards) gives you the freshest batch.",
      cat: "Ordering & Delivery"
    },
    { 
      q: "Is your oil lab-tested?", 
      a: "Yes, every single batch is tested in government-certified laboratories to ensure it meets our strict purity standards.",
      cat: "Testing & Quality Assurance"
    },
    { 
      q: "What makes Janpriya different from branded refined oils?", 
      a: "Unlike refined oils that use high heat and chemicals, we use traditional methods and cotton-cloth filtration to keep nutrients intact.",
      cat: "About the Groundnuts & Oil"
    },
    { 
      q: "What pack sizes are available?", 
      a: "We offer various sizes: 15KG Tins/Plastic, 5LTR Cans, 1LTR Bottles, and 500ML Bottles.",
      cat: "Ordering & Delivery"
    },
    { 
      q: "Where do you deliver?", 
      a: "We currently deliver pan-India, focusing on 07 major states with fast delivery partners.",
      cat: "Ordering & Delivery"
    },
    { 
      q: "Is delivery free?", 
      a: "Delivery is free for orders above ₹2000 in specific zones. For other orders, minimal shipping charges apply.",
      cat: "Ordering & Delivery"
    },
    { 
      q: "How can I place an order?", 
      a: "You can place an order directly through our website, or contact us via WhatsApp/Phone for manual orders.",
      cat: "Ordering & Delivery"
    },
    { 
      q: "Do you offer wholesale pricing?", 
      a: "Yes, we have special pricing for bulk orders and distributors. Please contact our support team.",
      cat: "Support & Policies"
    },
    { 
      q: "What are the payment methods?", 
      a: "We accept UPI, Credit/Debit cards, Net Banking, and offer Cash on Delivery in selected pin codes.",
      cat: "Ordering & Delivery"
    },
    { 
      q: "What is your return/refund policy?", 
      a: "We offer a 7-day easy return policy if the product is damaged or quality is not as promised.",
      cat: "Support & Policies"
    },
    { 
      q: "I have more questions — how can I contact you?", 
      a: "You can call us at +91 93263 28017 or email us at support@janpriyaoil.com.",
      cat: "Support & Policies"
    }
  ];

  const toggleItem = (idx: number) => {
    if (expandedItems.includes(idx)) {
      setExpandedItems(expandedItems.filter(i => i !== idx));
    } else {
      setExpandedItems([...expandedItems, idx]);
    }
  };

  return (
    <div className="min-h-screen bg-[#fef9f1] font-['Poppins'] relative overflow-hidden">
      {/* Background Watermarks */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="absolute text-9xl transform" style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            rotate: `${Math.random() * 360}deg`
          }}>🥜</div>
        ))}
      </div>

      {/* HERO SECTION - DARK GREEN */}
      <section className="relative h-[80vh] md:h-screen w-full bg-[#1a3a1a] flex flex-col overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#2d5a2d_0%,#0d1a0d_70%)]"></div>
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]"></div>
          <div className="absolute inset-0 flex justify-center">
             <div className="w-[150%] h-full opacity-10" style={{ 
               backgroundImage: 'repeating-conic-gradient(from 0deg, transparent 0deg 15deg, white 15deg 30deg)',
               maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
               WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
             }}></div>
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-12 flex flex-col lg:flex-row items-center justify-between h-full pt-28">
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left text-white">
            <div className="relative mb-6 self-center lg:ml-40 lg:-rotate-12">
               <div className="text-3xl md:text-4xl font-black tracking-tight leading-none text-white border-2 border-white/40 p-2 rounded-lg rotate-[-3deg]">
                 100%<br/>PURE
               </div>
               <svg className="absolute top-full left-1/2 -translate-x-1/2 w-16 h-16 text-white/60 mt-2" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 10 Q60 50 20 80 M20 80 L35 75 M20 80 L25 65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
               </svg>
            </div>
            <h1 className="text-6xl md:text-[120px] font-black tracking-tighter leading-none mb-6 drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] uppercase italic">
              Groundnut Oil
            </h1>
            <p className="text-white/80 text-sm md:text-base max-w-md leading-relaxed mb-10 font-medium">
              We know purity and quality matter to you — and so do clarity and trust. Here you'll find answers to the most common questions about Janpriya Oil, our products, delivery, and everything in between.
            </p>
          </div>

          <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end relative">
            <div className="relative w-full max-w-[600px] flex items-end justify-center transform lg:translate-y-12">
              <img src={bigOil} alt="15KG Tin" className="w-48 md:w-[420px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.6)] z-10" />
              <img src={plasticOil} alt="5L Can" className="absolute left-[-20px] md:left-0 bottom-4 w-32 md:w-[280px] object-contain drop-shadow-2xl z-30 translate-y-4" />
              <div className="absolute right-0 bottom-4 flex items-end space-x-[-20px] z-20 translate-y-8">
                 <img src={oneLtr} alt="1L Bottle" className="w-20 md:w-[140px] object-contain drop-shadow-2xl" />
                 <img src="input_file_0.png" alt="Small Bottle" className="w-16 md:w-[110px] object-contain drop-shadow-2xl scale-90 translate-x-[-15px]" />
              </div>
            </div>
            <div className="absolute -bottom-10 right-0 lg:right-10 flex flex-col items-center">
               <svg className="w-24 h-12 text-green-400 mb-2 rotate-12" viewBox="0 0 100 50">
                  <path d="M10 40 Q50 10 90 40" stroke="currentColor" fill="none" strokeWidth="2" strokeDasharray="5,5" />
                  <path d="M90 40 L80 35 M90 40 L85 30" stroke="currentColor" strokeWidth="2" />
               </svg>
               <button className="bg-green-700 hover:bg-green-800 text-white flex items-center space-x-4 px-8 py-4 rounded-full shadow-2xl transition-all font-bold group">
                  <span className="flex items-center justify-center w-8 h-8 bg-yellow-400 rounded-full text-green-900 group-hover:scale-110 transition-transform">
                    <ArrowRight size={18} />
                  </span>
                  <span className="uppercase tracking-widest text-sm">ORDER NOW</span>
               </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-16 md:h-24 z-20 overflow-hidden">
           <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full fill-[#fef9f1]">
              <path d="M0,160 L40,170 C80,180 160,200 240,190 C320,180 400,140 480,130 C560,120 640,140 720,160 C800,180 880,200 960,190 C1040,180 1120,140 1200,130 C1280,120 1360,140 1400,150 L1440,160 L1440,320 L0,320 Z"></path>
              <path d="M0,190 L60,180 C120,170 240,150 360,160 C480,170 600,210 720,220 C840,230 960,210 1080,190 C1200,170 1320,150 1380,140 L1440,130 L1440,320 L0,320 Z" fillOpacity="0.3"></path>
           </svg>
        </div>
      </section>

      {/* QUESTION SECTION BANNER */}
      <section className="py-12 px-4 md:px-12 flex flex-col items-center">
         <div className="bg-[#d6d9c0] rounded-[2.5rem] p-6 md:p-14 w-full max-w-6xl shadow-sm border border-black/5 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-6 relative">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
               <h2 className="text-4xl md:text-7xl font-bold tracking-tighter leading-tight">
                 <span className="text-[#e31e24]">Got Questions?</span><br className="hidden md:block" /> We've Got Answers!
               </h2>
            </div>
         </div>
         <div className="mt-8 flex items-center space-x-3 text-[#e31e24] font-bold text-xl md:text-2xl">
            <p>Can't find an answer? Call us at</p>
            <a href="tel:+919326328017" className="flex items-center space-x-2 border-b-2 border-transparent hover:border-[#e31e24] transition-all">
               <Phone size={24} />
               <span>+91 93263 28017</span>
            </a>
         </div>
      </section>

      {/* NEW Q&A AND TABLE OF CONTENT SECTION */}
      <section className="py-20 px-4 md:px-12 relative z-10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left: Table of Content */}
            <div className="lg:col-span-4 space-y-12">
              <h3 className="text-[#e31e24] text-3xl font-medium tracking-tight">Table of Content</h3>
              <ul className="space-y-6">
                {categories.map((cat, idx) => (
                  <li key={idx} className="flex items-center group cursor-pointer" onClick={() => setActiveCategory(cat)}>
                    <div className="flex items-center w-full">
                       <span className={`text-lg md:text-xl font-medium transition-colors ${
                         activeCategory === cat ? 'text-[#e31e24]' : 'text-gray-400 group-hover:text-gray-600'
                       }`}>
                         {cat}
                       </span>
                       {activeCategory === cat && (
                         <div className="ml-4 h-[2px] bg-[#e31e24] flex-grow opacity-60"></div>
                       )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Accordion FAQ List */}
            <div className="lg:col-span-8 space-y-2">
              {faqs.map((item, idx) => (
                <div key={idx} className="border-b border-gray-200 py-6 last:border-b-0 overflow-hidden">
                  <button 
                    onClick={() => toggleItem(idx)}
                    className="w-full flex items-start text-left justify-between group"
                  >
                    <div className="flex items-start">
                      <span className="text-gray-900 mr-4 font-bold text-lg leading-tight">—</span>
                      <h4 className={`text-lg md:text-xl font-bold transition-colors ${
                        expandedItems.includes(idx) ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'
                      }`}>
                        {item.q}
                      </h4>
                    </div>
                    <div className="ml-4 mt-1 flex-shrink-0">
                      {expandedItems.includes(idx) ? (
                        <Minus size={20} className="text-gray-400" />
                      ) : (
                        <Plus size={20} className="text-gray-400" />
                      )}
                    </div>
                  </button>
                  
                  {/* Answer Content */}
                  <div className={`transition-all duration-300 ease-in-out ${
                    expandedItems.includes(idx) ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="pl-8 text-gray-500 text-lg font-medium leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .faq-enter { animation: fade-in 0.5s ease-out forwards; }
      `}} />
    </div>
  );
};

export default FAQPage;
