
import React from 'react';
import { AppSection } from '../types';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 z-0 scale-105"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1920')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      />
      
      <div className="relative z-10 text-center px-4 animate-fade-in">
        <h2 className="text-orange-500 uppercase tracking-[0.3em] font-semibold text-sm mb-4">
          Herrería Industrial • Río Cuarto
        </h2>
        <h1 className="text-6xl md:text-8xl font-heading font-bold mb-6 tracking-tighter leading-none">
          HIERROS <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-700">AC</span>
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light">
          Fabricación experta de trailers, rejas personalizadas y accesorios en hierro y madera con la más alta precisión.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onExplore}
            className="px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-widest transition-all hover:scale-105"
          >
            Nuestros Trabajos
          </button>
          <button className="px-10 py-4 border border-white/20 hover:border-white bg-black/20 hover:bg-white/10 backdrop-blur text-white font-bold uppercase tracking-widest transition-all">
            Contactar Ahora
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 bg-gradient-to-b from-orange-500 to-transparent rounded-full" />
      </div>
    </section>
  );
};

export default Hero;
