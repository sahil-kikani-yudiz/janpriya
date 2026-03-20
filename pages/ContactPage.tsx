
import React from 'react';
import { Phone, Mail, MapPin, MessageSquare, User, FileText, Send } from 'lucide-react';
import bigOil from '../assets/products/15ltr.png'
import plasticOil from '../assets/products/5ltr.png'
import oneLtr from '../assets/products/1ltr.png'
import founderImage from '../assets/aboutUs/founder.webp'

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fef9f1] font-['Poppins']">
      {/* HERO SECTION - GOLDEN FARM */}
      <section className="relative h-[80vh] md:h-screen w-full flex flex-col overflow-hidden">
        {/* Farm Background */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000')`,
            filter: 'brightness(0.7) contrast(1.1)'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-12 flex flex-col lg:flex-row items-center justify-between h-full pt-28">
          
          {/* Left: 100% Pure Sketch */}
          <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start text-white">
            <div className="relative mb-6 lg:ml-20">
              <h2 className="text-6xl md:text-8xl font-['Caveat'] font-bold drop-shadow-lg rotate-[-5deg]">
                100%<br/>Pure
              </h2>
              <svg className="w-24 h-24 text-white mt-4 opacity-80" viewBox="0 0 100 100" fill="none">
                <path d="M10 20 Q50 20 80 60" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <path d="M80 60 L65 55 M80 60 L75 45" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Center: Product Showcase */}
          <div className="w-full lg:w-1/3 flex items-center justify-center relative">
            <div className="relative w-full max-w-[500px] flex items-end justify-center">
              <img src={bigOil} alt="15KG Tin" className="w-48 hidden md:block md:w-[380px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.6)] z-10" />
              <img src={plasticOil} alt="5L Can" className="absolute left-[-10px] md:left-0 bottom-4 w-28 md:w-[240px] object-contain drop-shadow-2xl z-30 translate-y-4" />
              <div className="absolute right-0 bottom-4 flex items-end space-x-[-15px] z-20 translate-y-8">
                 <img src={oneLtr} alt="1L Bottle" className="w-16 md:w-[120px] object-contain drop-shadow-2xl" />
              </div>
            </div>
          </div>

          {/* Right: Floating Yellow Card */}
          <div className="w-full lg:w-1/3 flex justify-center lg:justify-end">
             <div className="bg-[#f4c430] p-10 md:p-14 rounded-[3rem] shadow-[20px_20px_60px_rgba(0,0,0,0.3)] relative max-w-sm transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-4 left-4 opacity-10">
                   <svg width="60" height="60" viewBox="0 0 100 100" fill="currentColor"><path d="M10,10 Q50,0 90,10 T10,90" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
                </div>
                <div className="text-center space-y-4 text-white">
                   <p className="text-xl font-medium tracking-wide">Still have</p>
                   <h3 className="text-4xl md:text-5xl font-black tracking-tight">Questions?</h3>
                   <div className="h-px bg-white/30 w-1/2 mx-auto my-4"></div>
                   <p className="text-lg font-medium opacity-90 italic">We're just a</p>
                   <p className="text-3xl md:text-4xl font-black uppercase tracking-tighter">Call Away</p>
                </div>
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[25px] border-l-transparent border-r-[25px] border-r-transparent border-t-[30px] border-[#f4c430]"></div>
             </div>
          </div>
        </div>

        {/* Torn Paper Divider with Repeated CONTACT US */}
        <div className="absolute bottom-0 left-0 w-full h-24 md:h-32 z-20 overflow-hidden bg-[#c8d19a]/20">
           <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none">
              <div className="flex space-x-12 animate-marquee-fast">
                 {[...Array(6)].map((_, i) => (
                   <span key={i} className="text-5xl md:text-7xl font-black text-transparent border-text uppercase">CONTACT US</span>
                 ))}
              </div>
           </div>
           <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="absolute bottom-0 w-full h-full fill-[#fef9f1]">
              <path d="M0,160 L40,170 C80,180 160,200 240,190 C320,180 400,140 480,130 C560,120 640,140 720,160 C800,180 880,200 960,190 C1040,180 1120,140 1200,130 C1280,120 1360,140 1400,150 L1440,160 L1440,320 L0,320 Z"></path>
           </svg>
        </div>
      </section>

      {/* FOUNDER & INTRO SECTION */}
      <section className="py-24 px-4 md:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <h2 className="text-[#e31e24] text-5xl md:text-7xl font-bold tracking-tight">
                We'd Love to Hear From You!
              </h2>
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light">
                Whether you have a question, feedback, bulk inquiry, or just want to say hello the Janpriya team is always here to help. We're committed to bringing purity to your kitchen and building long-term relationships with every customer.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                 <div className="flex items-center space-x-4 p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
                    <div className="bg-[#e31e24]/10 p-4 rounded-2xl text-[#e31e24]"><Phone /></div>
                    <div><p className="text-sm font-bold text-gray-400">Call Us</p><p className="font-bold">+91 93283 28017</p></div>
                 </div>
                 <div className="flex items-center space-x-4 p-6 bg-white rounded-3xl shadow-sm border border-gray-100">
                    <div className="bg-[#e31e24]/10 p-4 rounded-2xl text-[#e31e24]"><Mail /></div>
                    <div><p className="text-sm font-bold text-gray-400">Email Us</p><p className="font-bold">hi@janpriyaoil.com</p></div>
                 </div>
              </div>
            </div>

            <div className="relative group">
               <div className="absolute -inset-4 bg-[#e31e24] rounded-[3rem] opacity-5 group-hover:scale-105 transition-transform"></div>
               <div className="relative bg-[#e31e24] rounded-[3rem] h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden shadow-2xl" style={{ backgroundImage: `url(${founderImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* NEW CONTACT FORM SECTION */}
      <section className="py-24 px-4 bg-[#fdf6e9] relative overflow-hidden">
        {/* Subtle Background Watermarks */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex flex-wrap gap-20 p-20">
          {[...Array(6)].map((_, i) => (
             <span key={i} className="text-9xl transform rotate-12">🥜</span>
          ))}
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Contact Header & Details */}
            <div className="lg:col-span-4 space-y-12">
               <div>
                  <p className="text-gray-500 font-bold text-sm tracking-widest uppercase mb-4">Contact Form</p>
                  <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-8">
                    Have Questions?<br />
                    <span className="text-gray-700">Contact Us Now</span>
                  </h2>
                  <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-sm">
                    From grinding the finest G20 groundnuts to delivering fresh oil directly to your home — we believe in doing it right, every time.
                  </p>
               </div>

               <div className="space-y-6 pt-4">
                  <div className="flex items-center space-x-4">
                     <div className="text-gray-400"><Phone size={24} /></div>
                     <p className="text-xl font-bold text-gray-700">+91 93263 28017</p>
                  </div>
                  <div className="flex items-start space-x-4">
                     <div className="text-gray-400 mt-1"><MapPin size={24} /></div>
                     <p className="text-lg font-medium text-gray-700 leading-snug">
                        Janpriya Mini oil mill<br />
                        Opp. Green Village Garden Restaurant,<br />
                        Kolki road, Upleta-360490
                     </p>
                  </div>
               </div>
            </div>

            {/* Right Column: Form Fields */}
            <div className="lg:col-span-8">
               <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="relative">
                     <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400">
                        <User size={20} />
                     </div>
                     <input 
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full bg-white border-2 border-gray-900/50 rounded-full py-5 pl-14 pr-8 focus:outline-none focus:border-[#e31e24] transition-colors font-medium text-gray-800 placeholder:text-gray-400"
                     />
                  </div>
                  {/* Phone */}
                  <div className="relative">
                     <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400">
                        <Phone size={20} />
                     </div>
                     <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        className="w-full bg-white border-2 border-gray-900/50 rounded-full py-5 pl-14 pr-8 focus:outline-none focus:border-[#e31e24] transition-colors font-medium text-gray-800 placeholder:text-gray-400"
                     />
                  </div>
                  {/* Email */}
                  <div className="relative">
                     <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400">
                        <Mail size={20} />
                     </div>
                     <input 
                        type="email" 
                        placeholder="Your Email" 
                        className="w-full bg-white border-2 border-gray-900/50 rounded-full py-5 pl-14 pr-8 focus:outline-none focus:border-[#e31e24] transition-colors font-medium text-gray-800 placeholder:text-gray-400"
                     />
                  </div>
                  {/* Subject */}
                  <div className="relative">
                     <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400">
                        <FileText size={20} />
                     </div>
                     <input 
                        type="text" 
                        placeholder="Subject" 
                        className="w-full bg-white border-2 border-gray-900/50 rounded-full py-5 pl-14 pr-8 focus:outline-none focus:border-[#e31e24] transition-colors font-medium text-gray-800 placeholder:text-gray-400"
                     />
                  </div>
                  {/* Message */}
                  <div className="md:col-span-2 relative">
                     <textarea 
                        placeholder="Message" 
                        rows={6}
                        className="w-full bg-white border-2 border-gray-900/50 rounded-[2.5rem] py-6 px-8 focus:outline-none focus:border-[#e31e24] transition-colors font-medium text-gray-800 placeholder:text-gray-400 resize-none"
                     ></textarea>
                  </div>
                  {/* Submit Button */}
                  <div className="md:col-span-2">
                     <button className="w-full bg-[#e31e24] hover:bg-red-700 text-white font-bold text-xl py-5 rounded-full shadow-lg shadow-red-600/20 transition-all active:scale-95 flex items-center justify-center space-x-3 group">
                        <span>Send Message</span>
                        <Send size={22} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                     </button>
                  </div>
               </form>
            </div>

          </div>
        </div>
      </section>

      {/* MAP & OUTLET SECTION */}
      <section className="py-24 px-4 bg-[#fdf6e9]">
         <div className="container mx-auto max-w-7xl">
            <div className="bg-white rounded-[4rem] overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row">
               <div className="w-full md:w-1/2 h-[400px] md:h-auto bg-gray-200">
                  <iframe 
                    title="Janpriya Outlet Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14781.423985559403!2d70.218556!3d21.7275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDQzJzM5LjAiTiA3MMKwMTMnMDYuOCJF!5e0!3m2!1sen!2sin!4v1625849581045!5m2!1sen!2sin" 
                    width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  ></iframe>
               </div>
               <div className="w-full md:w-1/2 p-12 md:p-20 space-y-10 flex flex-col justify-center">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-800">Our Factory Outlet</h3>
                  <div className="space-y-8">
                     <div className="flex items-start space-x-6">
                        <MapPin className="text-[#e31e24] mt-1 flex-shrink-0" size={32} />
                        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                           Janpriya Mini oil mill,<br/>
                           Opp. Green Village Garden Restaurant,<br/>
                           Kolki road, Upleta-360490, Gujarat.
                        </p>
                     </div>
                     <div className="flex items-start space-x-6">
                        <MessageSquare className="text-[#e31e24] mt-1 flex-shrink-0" size={32} />
                        <div className="space-y-2">
                           <p className="text-lg md:text-xl font-bold text-gray-800">Support Timing</p>
                           <p className="text-lg text-gray-600">Mon - Sat: 9:00 AM to 7:00 PM</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        .border-text { -webkit-text-stroke: 1px #8B4513; }
        @keyframes marquee-fast { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .animate-marquee-fast { animation: marquee-fast 10s linear infinite; }
      `}} />
    </div>
  );
};

export default ContactPage;
