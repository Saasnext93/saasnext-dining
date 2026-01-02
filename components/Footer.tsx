
import React from 'react';
import { Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black pt-32 pb-16 px-6 md:px-12 border-t border-neutral-900 z-50">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-12 mb-24">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-5xl md:text-7xl font-serif mb-10 leading-tight">Ready for the <br /><span className="italic font-light">extraordinary?</span></h2>
            <p className="text-neutral-500 text-lg max-w-sm mb-10 leading-relaxed font-light">
              Join us for a multi-sensory journey where every detail is curated for the discerning palate.
            </p>
            <div className="flex gap-6">
              <a href="#" className="p-4 border border-neutral-900 hover:border-neutral-500 hover:bg-neutral-900 transition-all rounded-full group">
                <Instagram className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-4 border border-neutral-900 hover:border-neutral-500 hover:bg-neutral-900 transition-all rounded-full group">
                <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="p-4 border border-neutral-900 hover:border-neutral-500 hover:bg-neutral-900 transition-all rounded-full group">
                <Facebook className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.4em] text-white mb-8 font-bold">Contact</h4>
            <div className="space-y-4">
              <p className="text-neutral-400 text-sm leading-relaxed">124 Savoury Street<br />London, UK E1 6AN</p>
              <p className="text-neutral-300 text-sm font-medium hover:text-white transition-colors cursor-pointer">reservations@lumina.com</p>
              <p className="text-neutral-400 text-sm font-mono">+44 20 7946 0123</p>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.4em] text-white mb-8 font-bold">Hours</h4>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-neutral-400 group">
                <span className="group-hover:text-white transition-colors">Tue - Thu</span>
                <span className="font-mono">18:00 - 23:00</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-400 group">
                <span className="group-hover:text-white transition-colors">Fri - Sat</span>
                <span className="font-mono">17:00 - 01:00</span>
              </div>
              <div className="flex justify-between text-sm text-neutral-400 group">
                <span className="group-hover:text-white transition-colors">Sunday</span>
                <span className="font-mono">12:00 - 21:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-neutral-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-600 font-bold">
            © 2024 LUMINA DINING EXPERIENCE.
          </span>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-4 group text-[10px] uppercase tracking-[0.5em] text-neutral-500 hover:text-white transition-all"
          >
            <span>Back to top</span>
            <div className="p-3 border border-neutral-900 rounded-full group-hover:bg-white group-hover:text-black transition-all shadow-xl">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>

          <div className="flex gap-10 text-[10px] uppercase tracking-[0.3em] text-neutral-600 font-bold">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
