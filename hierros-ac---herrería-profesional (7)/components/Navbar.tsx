
import React from 'react';
import { AppSection } from '../types';

interface NavbarProps {
  currentSection: AppSection;
  onNavigate: (section: AppSection) => void;
  isAdmin: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ currentSection, onNavigate, isAdmin }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => onNavigate(AppSection.Home)}
      >
        <div className="w-10 h-10 bg-orange-600 rounded flex items-center justify-center font-heading text-xl font-bold transition-transform group-hover:rotate-12">
          AC
        </div>
        <span className="font-heading text-2xl tracking-tighter uppercase font-bold">
          Hierros <span className="text-orange-500">AC</span>
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8">
        {[
          { label: 'Inicio', section: AppSection.Home },
          { label: 'Productos', section: AppSection.Products },
          { label: 'Contacto', section: AppSection.Contact },
        ].map((item) => (
          <button
            key={item.section}
            onClick={() => onNavigate(item.section)}
            className={`text-sm uppercase font-semibold tracking-widest transition-colors hover:text-orange-500 ${
              currentSection === item.section ? 'text-orange-500 border-b-2 border-orange-500' : 'text-gray-300'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <button
        onClick={() => onNavigate(AppSection.Admin)}
        className={`px-4 py-2 border rounded text-xs uppercase font-bold transition-all ${
          isAdmin 
            ? 'border-orange-500 text-orange-500 bg-orange-500/10' 
            : 'border-white/20 hover:border-white hover:bg-white/10'
        }`}
      >
        {isAdmin ? 'Dashboard Admin' : 'Admin Login'}
      </button>
    </nav>
  );
};

export default Navbar;
