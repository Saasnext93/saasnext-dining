
import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Dish } from '../types';

interface MenuSectionProps {
  dish: Dish;
  index: number;
  onVisible: () => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ dish, index, onVisible }) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ingredientsRef = useRef<HTMLDivElement>(null);
  const flavorBarsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Main timeline for the section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=250%", // Increased scroll distance to prevent rapid jumping between sections
          pin: true,
          pinSpacing: true, // Crucial for allowing the next section to wait
          scrub: 1,
          anticipatePin: 1,
          onEnter: onVisible,
          onEnterBack: onVisible,
        }
      });

      // 1. Initial State: Image is cinematic and slightly scaled
      tl.fromTo(imageContainerRef.current, 
        {
          width: '100vw',
          height: '100vh',
          x: 0,
          borderRadius: 0,
          scale: 1.15,
        },
        {
          width: '100%',
          height: '70vh',
          x: 0,
          borderRadius: '1.5rem',
          scale: 1,
          duration: 3,
          ease: "power2.inOut"
        }
      )
      
      // 2. Reveal text content after image has moved into place
      .from(contentRef.current, {
        opacity: 0,
        y: 40,
        duration: 1.5,
        ease: "power2.out"
      }, "-=1.5")
      
      // 3. Staggered reveal of ingredients
      .from(ingredientsRef.current?.children || [], {
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out"
      }, "-=0.5")

      // 4. Flavor bars animation
      .from(flavorBarsRef.current?.querySelectorAll('.flavor-bar') || [], {
        scaleX: 0,
        transformOrigin: "left",
        stagger: 0.15,
        duration: 1,
        ease: "power2.inOut"
      }, "-=0.8");

    }, sectionRef);

    return () => ctx.revert();
  }, [onVisible]);

  return (
    <section 
      ref={sectionRef} 
      className="relative w-full h-screen flex items-center justify-center bg-[#0a0a0a]"
      style={{ zIndex: 10 + index }} // Higher index for subsequent sections
    >
      <div className="container mx-auto px-6 md:px-12 h-full flex flex-col md:flex-row items-center gap-8 md:gap-16 py-12 md:py-24">
        
        {/* Cinematic Image Container */}
        <div className="w-full md:w-1/2 flex items-center justify-center relative">
          <div 
            ref={imageContainerRef} 
            className="relative w-full h-[45vh] md:h-[70vh] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-20 bg-neutral-900"
          >
            <img 
              src={dish.image} 
              alt={dish.name}
              className="w-full h-full object-cover"
              loading="eager"
            />
            {/* Moody Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80" />
            
            {/* Dish ID overlay */}
            <div className="absolute bottom-8 left-8 text-white">
              <span className="text-4xl md:text-7xl font-serif opacity-90">{dish.id}</span>
            </div>
          </div>
        </div>

        {/* Info Content */}
        <div ref={contentRef} className="w-full md:w-1/2 space-y-6 md:space-y-10 z-10">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.6em] text-neutral-500 mb-4 block font-medium">
              {dish.category}
            </span>
            <h2 className="text-4xl md:text-7xl font-serif mb-6 leading-[1.1] text-white">
              {dish.name}
            </h2>
            <p className="text-neutral-400 text-base md:text-xl font-light leading-relaxed max-w-lg italic">
              "{dish.description}"
            </p>
          </div>

          {/* Ingredients Grid */}
          <div className="grid grid-cols-2 gap-x-6 md:gap-x-12 gap-y-6" ref={ingredientsRef}>
            {dish.ingredients.map((ing, i) => (
              <div key={i} className="group border-l border-neutral-800 pl-4 hover:border-white transition-colors duration-500">
                <h4 className="text-[10px] md:text-sm font-bold uppercase tracking-widest text-neutral-200 mb-1">
                  {ing.name}
                </h4>
                <p className="text-[10px] md:text-xs text-neutral-500 font-medium">{ing.detail}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 md:pt-10 border-t border-neutral-900">
            <div className="flex justify-between items-center mb-8 md:mb-10">
               <span className="text-3xl md:text-4xl font-serif text-white">{dish.price}</span>
               <button className="text-[10px] md:text-xs uppercase tracking-widest border border-neutral-800 px-8 py-3 hover:bg-white hover:text-black transition-all duration-500 font-bold">
                 Reserve Experience
               </button>
            </div>

            {/* Flavor Metrics */}
            <div ref={flavorBarsRef} className="space-y-4 md:space-y-6">
              <span className="text-[9px] md:text-[11px] uppercase tracking-[0.3em] text-neutral-600 block font-semibold">Nuance & Profile</span>
              <div className="grid grid-cols-2 gap-x-6 md:gap-x-12 gap-y-5">
                {Object.entries(dish.flavorProfile).map(([key, value]) => (
                  <div key={key} className="space-y-2">
                    <div className="flex justify-between text-[9px] md:text-[10px] uppercase tracking-tighter text-neutral-400">
                      <span className="opacity-70">{key}</span>
                      <span className="font-mono">{value}%</span>
                    </div>
                    <div className="h-0.5 bg-neutral-900 w-full rounded-full overflow-hidden">
                      <div 
                        className="flavor-bar h-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.1)]" 
                        style={{ width: `${value}%`, backgroundColor: dish.accentColor }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Cinematic Background Typo */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full select-none pointer-events-none opacity-[0.015] overflow-hidden hidden lg:block">
        <h2 className="text-[30vw] font-serif leading-none whitespace-nowrap uppercase tracking-tighter italic">
          {dish.name.split(' ')[0]}
        </h2>
      </div>
    </section>
  );
};

export default MenuSection;
