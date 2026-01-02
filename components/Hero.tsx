
import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
      }
    });

    tl.to(imageRef.current, { scale: 1.2, filter: 'brightness(0.2)' }, 0)
      .to(textRef.current, { y: -100, opacity: 0 }, 0);

    // Initial entrance
    gsap.from(textRef.current?.children || [], {
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1.5,
      ease: "power4.out"
    });

  }, []);

  return (
    <section 
      ref={heroRef} 
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black"
    >
      <div 
        ref={imageRef}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
      </div>

      <div ref={textRef} className="relative z-10 text-center px-4 max-w-4xl">
        <h3 className="text-sm md:text-base uppercase tracking-[0.5em] mb-6 font-light text-neutral-400">
          Epicurean Theatre
        </h3>
        <h1 className="text-6xl md:text-9xl font-serif mb-8 leading-none">
          Taste the <br />
          <span className="italic">Unseen.</span>
        </h1>
        <p className="text-lg md:text-xl font-light text-neutral-300 max-w-xl mx-auto leading-relaxed">
          Embark on a culinary journey where ingredients tell a story, 
          and every dish is a masterwork of motion and flavor.
        </p>
        
        <div className="mt-12 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <span className="text-[10px] uppercase tracking-widest">Scroll to explore</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
