import React, { useState, useRef, useCallback } from 'react';
import { Microscope, Droplet, Nut, GripVertical } from 'lucide-react';
import sadMeal from '../assets/home/sad.png';
import happyMeal from '../assets/home/happy.png';

const ExperienceSection: React.FC = () => {
  const [splitPosition, setSplitPosition] = useState(50); // 0-100, default center
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(2, Math.min(98, (x / rect.width) * 100));
    setSplitPosition(percent);
  }, []);

  const handleMouseDown = () => { isDragging.current = true; };
  const handleMouseUp = useCallback(() => { isDragging.current = false; }, []);
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging.current) handleMove(e.clientX);
  }, [handleMove]);

  React.useEffect(() => {
    const onMouseMove = (e: MouseEvent) => { if (isDragging.current) handleMove(e.clientX); };
    const onMouseUp = () => { isDragging.current = false; };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [handleMove]);

  const stats = [
    { value: '01', label: 'Country' },
    { value: '07', label: 'States' },
    { value: '233', label: 'Districts' },
    { value: '70000+', label: 'Customers' },
  ];

  return (
    <section className="bg-[#fef9f1] overflow-hidden">
      {/* 1. Scrolling Marquee */}
      <div className="bg-red-600 py-3 relative overflow-hidden flex whitespace-nowrap border-y-2 border-white/20">
        <div className="animate-marquee inline-block">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-white font-bold text-sm md:text-lg uppercase tracking-wider mx-4">
              100% Pure | Triple-Filtered | G20 Groundnuts Only | Government Lab Tested | Trusted by Homes & Pro Chefs | 
            </span>
          ))}
        </div>
      </div>

      {/* 2. Transformation Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
          
          {/* Comparison Images (8 cols) - Draggable split */}
          <div
            ref={containerRef}
            className="lg:col-span-8 relative flex h-[400px] md:h-[500px] select-none cursor-col-resize"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseUp}
          >
            {/* Sad image (Without Janpriya) - clipped from left to split */}
            <div className="absolute left-0 top-0 bottom-0 overflow-hidden" style={{ width: `${splitPosition}%` }}>
              <div className="absolute left-0 top-0 h-full object-cover" style={{ width: `${(100 / splitPosition) * 100}%` }}>
                <img
                  src={sadMeal}
                  alt="Sad meal"
                  className="h-full w-full object-cover object-left grayscale brightness-75"
                  style={{ width: '100%', minWidth: '100%' }}
                  draggable={false}
                />
              </div>
              <div className="absolute top-4 left-4 bg-gray-900/40 backdrop-blur-md text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded-full border border-white/20 pointer-events-none">
                Without Janpriya
              </div>
            </div>

            {/* Happy image (With Janpriya) - clipped from split to right */}
            <div className="absolute right-0 top-0 bottom-0 overflow-hidden" style={{ width: `${100 - splitPosition}%` }}>
              <div className="absolute right-0 top-0 h-full object-cover" style={{ width: `${(100 / (100 - splitPosition)) * 100}%` }}>
                <img
                  src={happyMeal}
                  alt="Happy meal"
                  className="h-full w-full object-cover object-right"
                  style={{ width: '100%', minWidth: '100%' }}
                  draggable={false}
                />
              </div>
              <div className="absolute top-4 right-4 bg-green-500/80 backdrop-blur-md text-white text-[10px] md:text-xs font-bold px-3 py-1 rounded-full border border-white/20 pointer-events-none">
                With Janpriya
              </div>
            </div>

            {/* Center scroller - draggable split handle */}
            <div
              className="absolute top-0 bottom-0 z-20 flex items-center justify-center cursor-col-resize"
              style={{ left: `${splitPosition}%`, transform: 'translateX(-50%)' }}
              onMouseDown={handleMouseDown}
            >
              {/* Vertical line through center */}
              <div className="absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-md" />
              {/* Grip at center of images */}
              <div
                className="relative bg-white p-2 rounded-full shadow-xl border-2 border-gray-200 hover:border-red-500 hover:scale-110 transition-all flex items-center justify-center"
                aria-label="Drag to compare"
              >
                <GripVertical className="w-5 h-7 text-red-600" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          {/* Features Content (4 cols) */}
          <div className="lg:col-span-4 bg-[#c8d19a]/30 p-8 md:p-12 flex flex-col justify-center">
            <span className="text-red-600 font-bold tracking-[0.2em] text-xs mb-2 uppercase">From dull, lifeless meals</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a2f1a] leading-tight mb-4">
              To Happy Plates and Smiling Faces
            </h2>
            <p className="text-[#2a4d2a] font-bold text-sm mb-10 tracking-wide uppercase">
              All it takes is a change in your oil.
            </p>

            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="bg-white/80 p-2 rounded-lg shadow-sm">
                  <Droplet className="text-[#1a2f1a]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1a2f1a] text-lg">100% Pure</h4>
                  <p className="text-xs text-[#1a2f1a]/70 font-medium">No blending, no additives just clean, natural groundnut oil.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/80 p-2 rounded-lg shadow-sm">
                  <Nut className="text-[#1a2f1a]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1a2f1a] text-lg">G20 Groundnuts</h4>
                  <p className="text-xs text-[#1a2f1a]/70 font-medium">We use only premium G20 groundnuts for superior taste & nutrition.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-white/80 p-2 rounded-lg shadow-sm">
                  <Microscope className="text-[#1a2f1a]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1a2f1a] text-lg">Lab Tested</h4>
                  <p className="text-xs text-[#1a2f1a]/70 font-medium">Every batch is lab-tested for quality, safety, and purity assurance.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Stats Section */}
        <div className="mt-20 relative">
          {/* Subtle dotted track background */}
          <div className="absolute top-1/2 left-0 right-0 h-1 border-t-2 border-dotted border-gray-300 -translate-y-1/2 z-0"></div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-[#f7f2e1] rounded-2xl p-8 flex flex-col items-center justify-center border border-white shadow-lg transition-transform hover:scale-105 duration-300">
                <div className="text-4xl md:text-5xl font-black text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 font-bold text-lg md:text-xl">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}} />
    </section>
  );
};

export default ExperienceSection;
