
import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Home Chef",
    rating: 5,
    text: "The aroma of this oil when cooking traditional recipes is unmatched. It reminds me of the pure oil we used to get directly from mills years ago.",
    image: "https://i.pravatar.cc/150?u=rahul"
  },
  {
    id: 2,
    name: "Mahek Parsaniya",
    role: "Customer",
    rating: 4,
    text: "Janpriya Oil is the purest I've used. The taste, aroma, and quality take me back to my childhood. No chemicals, just real groundnut oil — perfect for healthy cooking!",
    image: "https://i.pravatar.cc/150?u=mahek"
  },
  {
    id: 3,
    name: "Vikram Mehta",
    role: "Fitness Enthusiast",
    rating: 5,
    text: "Switched to Janpriya for its cold-pressed quality. It's much lighter than other oils and I feel better knowing it's 100% natural and lab-tested.",
    image: "https://i.pravatar.cc/150?u=vikram"
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default to middle one

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const current = testimonials[activeIndex];
  const prevIdx = (activeIndex - 1 + testimonials.length) % testimonials.length;
  const nextIdx = (activeIndex + 1) % testimonials.length;

  return (
    <section className="bg-[#c2cc9d] py-20 px-4 relative overflow-hidden">
      {/* Decorative Peanut Bottom Left */}
      <div className="absolute bottom-4 left-4 md:bottom-10 md:left-10 opacity-60 w-32 md:w-48">
        <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40,60 C40,40 60,30 80,30 C100,30 110,50 120,50 C130,50 140,30 160,30 C180,30 200,40 200,60 C200,80 180,90 160,90 C140,90 130,70 120,70 C110,70 100,90 80,90 C60,90 40,80 40,60" stroke="#3d442a" strokeWidth="1.5" />
          <path d="M50,70 Q70,50 90,70 T130,70" stroke="#3d442a" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="75" cy="65" r="8" fill="#5c6340" opacity="0.2" />
          <circle cx="145" cy="55" r="10" fill="#5c6340" opacity="0.2" />
        </svg>
      </div>

      {/* Decorative Peanut Bottom Right */}
      <div className="absolute bottom-4 right-4 md:bottom-10 md:right-10 opacity-60 w-32 md:w-48 scale-x-[-1]">
        <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M40,60 C40,40 60,30 80,30 C100,30 110,50 120,50 C130,50 140,30 160,30 C180,30 200,40 200,60 C200,80 180,90 160,90 C140,90 130,70 120,70 C110,70 100,90 80,90 C60,90 40,80 40,60" stroke="#3d442a" strokeWidth="1.5" />
          <circle cx="75" cy="65" r="8" fill="#5c6340" opacity="0.2" />
          <circle cx="145" cy="55" r="10" fill="#5c6340" opacity="0.2" />
        </svg>
      </div>

      <div className="container mx-auto text-center max-w-5xl">
        <p className="text-[#3d442a] uppercase tracking-[0.3em] font-medium mb-4 text-xs md:text-sm">Testimonials</p>
        <h2 className="text-4xl md:text-6xl font-medium text-gray-900 mb-16 tracking-tight">What Our Customers Say</h2>

        <div className="flex items-center justify-center mb-10">
          {/* Prev Navigation */}
          <div className="hidden md:flex items-center flex-grow justify-end pr-8">
            <button 
              onClick={prevTestimonial}
              className="text-[#3d442a] font-medium mr-4 hover:opacity-70 transition-opacity"
            >
              Prev
            </button>
            <div className="h-[1px] bg-[#3d442a] w-32 lg:w-48 opacity-60"></div>
          </div>

          {/* Avatars Container */}
          <div className="flex items-center space-x-4 md:space-x-8">
            {/* Left Avatar (Smaller) */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white/50 overflow-hidden opacity-50 transition-all duration-500 scale-90">
              <img src={testimonials[prevIdx].image} alt="Previous" className="w-full h-full object-cover" />
            </div>

            {/* Active Avatar (Center - Larger) */}
            <div className="relative group cursor-pointer" onClick={nextTestimonial}>
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white overflow-hidden shadow-2xl transition-all duration-500 scale-110 z-10">
                <img src={current.image} alt={current.name} className="w-full h-full object-cover" />
              </div>
            </div>

            {/* Right Avatar (Smaller) */}
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white/50 overflow-hidden opacity-50 transition-all duration-500 scale-90">
              <img src={testimonials[nextIdx].image} alt="Next" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Next Navigation */}
          <div className="hidden md:flex items-center flex-grow justify-start pl-8">
            <div className="h-[1px] bg-[#3d442a] w-32 lg:w-48 opacity-60"></div>
            <button 
              onClick={nextTestimonial}
              className="text-[#3d442a] font-medium ml-4 hover:opacity-70 transition-opacity"
            >
              Next
            </button>
          </div>
        </div>

        {/* Info Area */}
        <div className="mt-8 transition-all duration-500 transform">
          <h4 className="text-xl md:text-2xl font-bold text-gray-900 mb-1">{current.name}</h4>
          <p className="text-[#3d442a]/70 font-medium text-sm mb-4 uppercase tracking-widest">{current.role}</p>
          
          {/* Rating Stars */}
          <div className="flex justify-center space-x-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                size={18} 
                className={`${i < current.rating ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-400/30 text-gray-400/30'}`} 
              />
            ))}
          </div>

          {/* Testimonial Text */}
          <p className="text-[#3d442a] text-lg md:text-xl leading-relaxed max-w-3xl mx-auto font-light">
            "{current.text}"
          </p>
        </div>

        {/* Mobile Nav buttons */}
        <div className="flex md:hidden justify-center mt-12 space-x-8">
          <button onClick={prevTestimonial} className="bg-white/20 p-3 rounded-full border border-white/40 text-[#3d442a] font-bold">Prev</button>
          <button onClick={nextTestimonial} className="bg-white/20 p-3 rounded-full border border-white/40 text-[#3d442a] font-bold">Next</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
