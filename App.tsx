
import React, { useLayoutEffect, useRef, useState, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU_DATA } from './constants';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>('Home');

  const handleVisible = useCallback((category: string) => {
    setActiveCategory(category);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Create a small delay to allow React to finish DOM paint before calculation
      setTimeout(() => {
        ScrollTrigger.refresh();
      }, 100);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    // Extensive refresh strategy for complex pinned layouts
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('load', handleLoad);
    window.addEventListener('resize', handleLoad);
    
    // Periodically refresh for first few seconds to catch late image loads
    const intervals = [500, 1500, 3000].map(ms => setTimeout(handleLoad, ms));

    return () => {
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('resize', handleLoad);
      intervals.forEach(clearTimeout);
    };
  }, []);

  return (
    <div ref={containerRef} className="bg-[#0a0a0a] min-h-screen text-white overflow-x-hidden">
      <Header activeCategory={activeCategory} />
      
      <main className="relative w-full">
        <Hero />
        
        <div id="menu-sections" className="relative w-full">
          {MENU_DATA.map((dish, index) => (
            <MenuSection 
              key={dish.id} 
              dish={dish} 
              index={index} 
              onVisible={() => handleVisible(dish.category)}
            />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
