
import React from 'react';
import { Share2 } from 'lucide-react';
import aboutImage from '../assets/aboutUs/aboutus.jpg';
import oil from '../assets/aboutUs/oil.jpg';
import family from '../assets/aboutUs/family2.jpg';
import choleImage from '../assets/aboutUs/c2.jpg';
import samosaImage from '../assets/aboutUs/s.jpg';
import founderImage from '../assets/aboutUs/founder.webp';

type RecipeShowcaseProps = {
  variant: 'chole' | 'samosa';
  tagScript: string;
  title: string;
  blurb: string;
  imageSrc: string;
  imageAlt: string;
  subScript?: string;
};
  
const RecipeShowcaseCard: React.FC<RecipeShowcaseProps> = ({
  variant,
  tagScript,
  title,
  blurb,
  imageSrc,
  imageAlt,
  subScript,
}) => {
  const isChole = variant === 'chole';

  /* Chole asset is a full-bleed design (typography + photo in one file). Stacking HTML on top caused
     double text, harsh seams, and edge artifacts. Render image-only + CTA. */
  if (isChole) {
    return (
      <article className="relative flex min-h-[350px] flex-col overflow-hidden rounded-[20px] bg-[#3d2b1f] shadow-xl md:min-h-[530px]" style={{ backgroundImage: `url(${imageSrc})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>

      <div className="relative mt-auto min-h-[200px] flex-1 overflow-hidden">
        <img src={imageSrc} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover object-center opacity-0" loading="lazy" />
        <span className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-md">
          ♥
        </span>
      </div>

      <a
        href="#"
        className="absolute bottom-4 right-4 z-20 rounded-full bg-white/95 px-4 py-2 text-center shadow-lg transition hover:bg-white md:bottom-5 md:right-5 md:px-5"
        onClick={(e) => e.preventDefault()}
      >
        <span className="block text-[11px] font-bold uppercase tracking-wide text-gray-900">Get recipe</span>
        <span className="block text-[9px] font-medium uppercase tracking-tighter text-gray-500">Link to blog</span>
      </a>
    </article>
    );
  }

  return (
    <article className="relative flex min-h-[300px] flex-col overflow-hidden rounded-[20px] bg-[#3d2b1f] shadow-xl md:min-h-[340px]" style={{ backgroundImage: `url(${imageSrc})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="relative z-10 flex flex-shrink-0 flex-col px-6 pb-4 pt-6 md:px-8 md:pb-5 md:pt-8">
        <p className="font-serif text-lg italic text-white/95 md:text-xl">{tagScript}</p>
        <h3 className="mt-1 text-4xl font-black capitalize leading-none tracking-tight text-[#f5d547] md:text-5xl">
          {title}
        </h3>
        {subScript ? (
          <p className="mt-2 font-serif text-base italic text-white/90 md:text-lg">{subScript}</p>
        ) : null}
        <p className="mt-3 max-w-[min(100%,280px)] text-xs leading-snug text-white/80 md:text-sm">{blurb}</p>
      </div>

      <div className="relative mt-auto min-h-[200px] flex-1 overflow-hidden">
        <img src={imageSrc} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover object-center opacity-0" loading="lazy" />
        <span className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-md">
          ♥
        </span>
      </div>

      <a
        href="#"
        className="absolute bottom-4 right-4 z-20 rounded-full bg-white/95 px-4 py-2 text-center shadow-lg transition hover:bg-white md:bottom-5 md:right-5 md:px-5"
        onClick={(e) => e.preventDefault()}
      >
        <span className="block text-[11px] font-bold uppercase tracking-wide text-gray-900">Get recipe</span>
        <span className="block text-[9px] font-medium uppercase tracking-tighter text-gray-500">Link to blog</span>
      </a>
    </article>
  );
};

const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#fef9f1] flex flex-col overflow-x-hidden font-['Poppins']">
      
      {/* 1. HERO SECTION (Maintained from previous design) */}
      <section className="relative h-[65vh] md:h-[85vh] w-full flex flex-col overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"   
          style={{ 
            backgroundImage: `url(${aboutImage})`,
            filter: 'brightness(0.5) saturate(1.2)'
          }}
        >
          <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-30"
                 style={{
                   backgroundImage: 'repeating-linear-gradient(115deg, white 0px, white 30px, transparent 120px, transparent 200px)',
                   maskImage: 'radial-gradient(circle at 10% 10%, black, transparent 80%)',
                   WebkitMaskImage: 'radial-gradient(circle at 10% 10%, black, transparent 80%)'
                 }}>
            </div>
          </div>
        </div>
      </section>

      {/* Swad bhi, Sehat bhi — staggered grid + recipe cards */}
      <section className="relative py-16 md:py-24 px-4 md:px-12 bg-[#fdf7ed] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          aria-hidden
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Ctext x='10' y='60' font-size='48' fill='%23888'%3E🫖%3C/text%3E%3C/svg%3E")`,
            backgroundSize: '180px 180px',
          }}
        />
        <p className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 select-none text-[clamp(4rem,18vw,14rem)] font-black uppercase leading-none text-white/25">
          ABOUT US
        </p>

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-x-12 lg:gap-y-12">
            <div className="space-y-4 lg:pt-4">
              <h2 className="text-4xl font-bold text-[#e41e26] md:text-5xl">
                Swad bhi, Sehat bhi.
              </h2>
              <p className="max-w-lg text-lg text-[#333333] md:text-xl">
                With Janpriya Oil, you don&apos;t have to choose between taste and health.
              </p>
            </div>

            <RecipeShowcaseCard
              variant="chole"
              tagScript="Special Delicious"
              title="CHOLE"
              blurb="Crispy bhatura &amp; rich masala — cook with oil that lifts every bite."
              imageSrc={choleImage}
              imageAlt="Chole bhature in a bowl"
            />

            <RecipeShowcaseCard
              variant="samosa"
              tagScript="Special Tasty"
              title="Samosa"
              subScript="Enjoy This Taste"
              blurb="Golden, flaky snacks — fried in purity you can taste."
              imageSrc={samosaImage}
              imageAlt="Samosas on a wooden plate with chutney"
            />

            <div className="flex items-center lg:items-start">
              <p className="text-base leading-relaxed text-[#333333] md:text-lg">
                That&apos;s why our groundnut oil is made using traditional low-heat crushing and triple cloth
                filtration — preserving both the natural taste and the nutrients. We use only G20-grade groundnuts
                and ensure every batch is lab-tested for purity. The result? Flavour-rich cooking without a trace of
                chemicals or compromise. Whether you&apos;re making a spicy tadka, frying your favorite snacks, or
                preparing a family meal, Janpriya gives you the perfect balance of Swad bhi, Sehat bhi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Serving trust — founding story (above What makes) */}
      <section className="bg-[#fef9f1] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 md:gap-14 lg:grid-cols-2 lg:gap-16 md:px-10">
          <div className="order-2 h-full w-full overflow-hidden   shadow-sm md:rounded-r-[2rem] lg:order-1 ">
            <div className="flex h-full  flex-col items-center justify-center px-8 py-16 text-center">
              <p className="font-['Poppins'] text-3xl font-semibold tracking-tight text-white md:text-4xl lg:text-5xl">
                <img src={founderImage} alt="Janpriya founders" className="h-full w-full object-cover" />
              </p>
            </div>
          </div>

          <div className="order-1 space-y-6 text-left lg:order-2 lg:pl-2">
            <h2 className="text-3xl font-bold leading-tight text-[#e31e24] md:text-4xl lg:text-[2.5rem]">
              Serving Trust, Taste &amp; Tradition Since 2019
            </h2>
            <div className="space-y-5 text-base leading-relaxed text-gray-900 md:text-lg">
              <p>
                Janpriya Oil was founded in 2019 by <strong className="font-semibold">Girish Parsaniya</strong> and{' '}
                <strong className="font-semibold">Hitesh Makadiya</strong> with one clear mission — to deliver pure,
                chemical-free, groundnut oil to every home. Tired of seeing refined and adulterated oils in the market,
                they took a bold step to create a brand that puts health, purity, and taste first.
              </p>
              <p>
                Today, Janpriya is a name trusted by 70,000+ families across 233 districts in 7 Indian states. Our oil
                is made from premium G20-quality groundnuts, processed through a triple-filtration method, ensuring
                natural flavor, rich aroma, and unmatched purity in every drop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT MAKES JANPRIYA DIFFERENT? */}
      <section className="relative bg-[#f7f3ea] py-16 px-4 md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-gray-200/80 bg-white p-8 shadow-sm md:rounded-[3.125rem] md:p-14 lg:p-20">
            {/* Groundnut line illustration — top right */}
            <div className="pointer-events-none absolute right-6 top-6 w-20 opacity-90 md:right-10 md:top-10 md:w-28" aria-hidden>
              <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-auto w-full text-gray-900">
                <path
                  d="M40,60 C40,40 60,30 80,30 C100,30 110,50 120,50 C130,50 140,30 160,30 C180,30 200,40 200,60 C200,80 180,90 160,90 C140,90 130,70 120,70 C110,70 100,90 80,90 C60,90 40,80 40,60"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="75" cy="65" r="6" fill="currentColor" opacity="0.25" />
                <circle cx="145" cy="55" r="8" fill="currentColor" opacity="0.25" />
              </svg>
            </div>

            <h2 className="mb-12 text-center text-2xl font-bold uppercase leading-tight tracking-tight md:mb-16 md:text-4xl lg:text-5xl [text-wrap:balance]">
              <span className="text-gray-900">What makes </span>
              <span className="text-[#e31e24]">Janpriya different?</span>
            </h2>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 lg:gap-10">
              {[
                {
                  title: '100% G20 Groundnuts',
                  desc:
                    'We use only the finest G20 grade groundnuts known for their rich oil content, aroma, and natural taste. No mix, no compromise — just pure quality in every drop.',
                },
                {
                  title: 'Triple Filtered Zero Chemicals',
                  desc:
                    'Our oil goes through a 3-stage cloth filtration process to remove all impurities — without using a single chemical. What you get is clean, clear, and truly natural groundnut oil.',
                },
                {
                  title: 'Lab Tested 2-Year Guarantee',
                  desc:
                    'Every batch of Janpriya Oil is tested in certified government labs to ensure purity and safety. With a 2-year shelf life, you can store it worry-free without losing quality.',
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="flex h-full flex-col rounded-[26px] border border-[#bfc4a3] bg-[#d9dbbc] px-8 py-10 text-center shadow-sm md:px-10 md:py-12"
                >
                  <h3 className="mx-auto mb-5 max-w-[14rem] text-lg font-bold leading-snug text-[#e31e24] md:text-xl">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-gray-900 md:text-[0.9375rem]">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHY WE EXIST & JOIN FAMILY */}
      <section className="bg-[#fdf8e6] py-20 px-4 md:px-10 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16 xl:gap-20">
            {/* Left: collage — oil (tall) | review pill + family */}
            <div className="lg:col-span-5">
              <div className="mx-auto grid max-w-lg grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-2 sm:gap-4 md:gap-5">
                {/* Oil column */}
                <div className="relative min-h-0 sm:row-span-1">
                  <div className="absolute -left-2 -top-10 z-20 md:-left-4 md:-top-14">
                    <div className="relative flex h-[7.5rem] w-[7.5rem] items-center justify-center rounded-full bg-white p-1 shadow-2xl md:h-[10.5rem] md:w-[10.5rem]">
                      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-full border-2 border-gray-100 px-2">
                        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden>
                          <line x1="50" y1="10" x2="50" y2="90" stroke="#e5e7eb" strokeWidth="0.6" />
                          <line x1="10" y1="50" x2="90" y2="50" stroke="#e5e7eb" strokeWidth="0.6" />
                        </svg>
                        <span className="absolute top-2.5 z-[1] max-w-[5.5rem] text-center text-[8px] font-bold uppercase leading-tight tracking-[0.12em] text-gray-500 md:top-3 md:max-w-none md:text-[10px]">
                          100% PURE
                        </span>
                        <span className="relative z-[1] text-3xl md:text-4xl" aria-hidden>
                          🥜
                        </span>
                        <span className="absolute bottom-2.5 z-[1] max-w-[5.5rem] text-center text-[7px] font-bold uppercase leading-tight tracking-[0.08em] text-gray-500 md:bottom-3 md:text-[9px]">
                          Janpriya Oil
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                    <img src={oil} alt="Golden groundnut oil poured into a bowl" className="aspect-[3/4] w-full object-cover object-center md:min-h-[420px] md:aspect-auto md:h-full" />
                  </div>
                </div>

                {/* Review pill + family column */}
                <div className="flex min-h-0 flex-col gap-4 sm:justify-between">
                  <div className="relative z-10 flex w-full min-w-0 flex-wrap items-center gap-x-2 gap-y-2 rounded-full border-2 border-white bg-[#d9e1bc] px-3 py-2.5 pl-3 shadow-lg md:gap-3 md:px-4 md:py-3">
                    <Share2 className="h-4 w-4 shrink-0 text-gray-700 md:h-5 md:w-5" strokeWidth={2} aria-hidden />
                    <div className="flex min-w-0 -space-x-2">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="h-7 w-7 shrink-0 overflow-hidden rounded-full border-2 border-white bg-gray-200 shadow-sm md:h-8 md:w-8"
                        >
                          <img src={`https://i.pravatar.cc/100?u=${i + 20}`} alt="" className="h-full w-full object-cover" />
                        </div>
                      ))}
                    </div>
                    <span className="ml-auto text-[10px] font-black uppercase tracking-tight text-gray-800 md:text-xs">
                      50k+ Reviews
                    </span>
                  </div>
                  <div className="overflow-hidden rounded-3xl border-4 border-white shadow-xl">
                    <img
                      src={family}
                      alt="Family enjoying a meal together"
                      className="aspect-[3/4] w-full object-cover object-center md:min-h-[320px] md:aspect-auto md:h-full md:max-h-[min(480px,52vh)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: copy */}
            <div className="space-y-12 lg:col-span-7 lg:pl-2">
              <div className="space-y-5">
                <h2 className="text-4xl font-bold tracking-tight text-[#e54b4b] md:text-5xl">Why We Exist</h2>
                <p className="text-lg font-light leading-relaxed text-gray-900 md:text-xl">
                  We believe good health begins in the kitchen. And that starts with what you cook in. Our aim is to bring back the real taste of groundnut oil that families used to enjoy - without any harmful chemicals or artificial processing. Just real, honest oil you can trust.
                </p>
              </div>

              <div className="space-y-5">
                <h2 className="text-4xl font-bold tracking-tight text-[#e54b4b] md:text-5xl">Join the Janpriya Family</h2>
                <p className="text-lg font-light leading-relaxed text-gray-900 md:text-xl">
                  Whether you&apos;re a health-conscious parent, or a distributor, Janpriya Oil is for you. We&apos;re on a mission to make every Indian home healthier, one drop of purity at a time. Janpriya is here with the honesty your kitchen deserves. Trusted by 70,000+ families across India - it&apos;s not just oil, it&apos;s a feeling. Whether you&apos;re cooking for love or for a living, we&apos;ve got your back.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER BLACK MARQUEE BANNER */}
      <section className="bg-black py-5 relative z-20 overflow-hidden">
        <div className="flex whitespace-nowrap animate-footer-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="inline-flex items-center mx-12 space-x-6">
               <span className="text-white font-bold text-sm uppercase tracking-[0.2em] opacity-90">Behind Every Pack - 100% G20 Groundnuts</span>
               <span className="text-white/30 text-2xl font-black">/</span>
               <span className="text-white font-bold text-sm uppercase tracking-[0.2em] opacity-90">Taste the Purity of Nature</span>
               <span className="text-white/30 text-2xl font-black">/</span>
            </div>
          ))}
        </div>
      </section>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes footer-marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-footer-marquee { animation: footer-marquee 40s linear infinite; }
      `}} />
    </div>
  );
};

export default AboutPage;
