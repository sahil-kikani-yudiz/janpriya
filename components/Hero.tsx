
import React from 'react';
import homeImage from '../assets/home/homeScreen.jpg';
import fiveLtr from '../assets/products/5ltr.png';
import oneLtr from '../assets/products/1ltr.png';
import fifteenKg from '../assets/products/15ltr.png';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full flex flex-col overflow-hidden font-['Poppins'] bg-[#fef9f1]">
      {/* 1. Farm Sunset Background with Windmills */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700"
        style={{ 
          backgroundImage: `url(${homeImage})`,
          filter: 'brightness(0.7) saturate(1.1)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent"></div>
      </div>

      {/* 2. Main Hero Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-12 flex flex-col lg:flex-row items-center justify-between pt-32 pb-20 flex-grow gap-12 lg:gap-0">
        
        {/* Left: Typography */}
        <div className="w-full lg:w-1/2 text-center lg:text-left flex flex-col justify-center items-center lg:items-start lg:pr-16">
          <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6 drop-shadow-2xl">
            Pure Groundnut Oil,<br />
            Straight from the Source
          </h1>
          <p className="text-white/95 text-xl md:text-2xl lg:text-3xl font-bold italic tracking-tight drop-shadow-lg">
            Taste, Aroma, and Trust in Every Drop...
          </p>
        </div>

        {/* Right: Product Showcase */}
        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end relative h-full">
          <div className="relative w-full max-w-[600px] flex items-end justify-center transform lg:translate-y-12">
            {/* 15KG Tin */}
            <img 
              src={fifteenKg} 
              alt="Janpriya 15KG Tin" 
              className="w-48 md:w-[420px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.5)] z-10"
            />
            {/* 5L Can */}
            <img 
              src={fiveLtr} 
              alt="Janpriya 5L Can" 
              className="absolute left-[-10px] md:left-0 w-32 bottom-14 md:-bottom-10 md:w-[280px] object-contain drop-shadow-2xl z-30 translate-y-4"
            />
            {/* Bottles */}
            <div className="absolute right-0 bottom-4 flex items-end space-x-[-20px] z-20 translate-y-8">
               <img 
                src={oneLtr} 
                alt="Janpriya 1L Bottle" 
                className="w-20 md:w-[140px] object-contain drop-shadow-2xl"
              />
               <img 
                src={oneLtr}
                alt="Janpriya 500ml Bottle" 
                className="w-16 md:w-[110px] object-contain drop-shadow-2xl scale-90 translate-x-[-15px]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Red & Beige Wavy Bottom Transition */}
      <div className="absolute bottom-0 left-0 w-full z-40 h-[100px] md:h-[200px] pointer-events-none">
        {/* Dark Red Wave Layer */}
        <svg 
          viewBox="0 0 1440 320" 
          className="absolute bottom-0 left-0 w-full h-full preserve-3d"
          preserveAspectRatio="none"
        >
          <path 
            fill="#e31e24" 
            fillOpacity="1" 
            d="M0,224L60,208C120,192,240,160,360,165.3C480,171,600,213,720,218.7C840,224,960,192,1080,176C1200,160,1320,160,1380,160L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
        {/* Lighter Wave Layer */}
        <svg 
          viewBox="0 0 1440 320" 
          className="absolute bottom-[-10px] left-0 w-full h-[80%] md:h-full opacity-30"
          preserveAspectRatio="none"
        >
          <path 
            fill="#f67272" 
            fillOpacity="1" 
            d="M0,192L60,202.7C120,213,240,235,360,213.3C480,192,600,128,720,122.7C840,117,960,171,1080,186.7C1200,203,1320,181,1380,170.7L1440,160L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
          ></path>
        </svg>
        {/* Final Base Background Color Wave */}
        <svg 
          viewBox="0 0 1440 320" 
          className="absolute bottom-[-20px] left-0 w-full h-[60%] md:h-[80%]"
          preserveAspectRatio="none"
        >
          <path 
            fill="#fef9f1" 
            fillOpacity="1" 
            d="M0,256L80,245.3C160,235,320,213,480,213.3C640,213,800,235,960,240C1120,245,1280,235,1360,229.3L1440,224L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"
          ></path>
        </svg>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .preserve-3d { transform-style: preserve-3d; }
      `}} />
    </div>
  );
};

export default Hero;
