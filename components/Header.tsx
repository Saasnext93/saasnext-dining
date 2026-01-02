
import React from 'react';
import { Utensils, Calendar, MapPin } from 'lucide-react';

interface HeaderProps {
  activeCategory: string;
}

const Header: React.FC<HeaderProps> = ({ activeCategory }) => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 py-4 md:px-12 md:py-6 mix-blend-difference">
      <div className="flex items-center gap-2">
        <Utensils className="w-6 h-6" />
        <span className="text-xl font-serif tracking-widest uppercase">Lumina</span>
      </div>

      <nav className="hidden md:flex gap-8 items-center text-sm tracking-widest uppercase font-light">
        <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Menu</span>
        <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Our Story</span>
        <span className="opacity-50 hover:opacity-100 transition-opacity cursor-pointer">Private Dining</span>
      </nav>

      <div className="flex gap-4 items-center">
        <button className="bg-white text-black px-6 py-2 text-xs uppercase tracking-widest font-bold hover:bg-neutral-200 transition-colors">
          Book Table
        </button>
      </div>
    </header>
  );
};

export default Header;
