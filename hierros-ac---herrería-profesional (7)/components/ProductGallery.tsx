
import React, { useState } from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [currentImg, setCurrentImg] = useState(0);

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev + 1) % product.imageUrls.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImg((prev) => (prev - 1 + product.imageUrls.length) % product.imageUrls.length);
  };

  return (
    <div className="group relative bg-zinc-900 border border-white/5 overflow-hidden hover:border-orange-500/50 transition-all duration-500">
      <div className="aspect-[4/3] overflow-hidden relative">
        {/* Slider Images */}
        <div 
          className="flex transition-transform duration-500 ease-out h-full"
          style={{ transform: `translateX(-${currentImg * 100}%)` }}
        >
          {product.imageUrls.map((url, i) => (
            <img 
              key={i}
              src={url} 
              alt={`${product.name} view ${i + 1}`}
              className="w-full h-full object-cover flex-shrink-0"
            />
          ))}
        </div>

        {/* Navigation Arrows (Only if more than 1 image) */}
        {product.imageUrls.length > 1 && (
          <>
            <button 
              onClick={prevImg}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-orange-600"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <button 
              onClick={nextImg}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-orange-600"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>

            {/* Dots Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
              {product.imageUrls.map((_, i) => (
                <div 
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${currentImg === i ? 'bg-orange-500 w-4' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-4 left-4">
          <span className="text-[10px] px-2 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-white font-bold uppercase tracking-widest rounded">
            {product.imageUrls.length} FOTOS
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <span className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-2 block">
          {product.category}
        </span>
        <h3 className="text-xl font-heading font-bold mb-2 group-hover:text-orange-500 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-400 text-sm mb-6 line-clamp-2">
          {product.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold font-heading text-white">
            ${product.price.toLocaleString()}
          </span>
          <button className="text-xs uppercase font-bold text-orange-500 hover:text-orange-400 transition-colors flex items-center gap-1">
            Consultar <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProductGalleryProps {
  products: Product[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ products }) => {
  const [filter, setFilter] = useState<string>('Todos');
  const categories = ['Todos', 'Trailers', 'Rejas', 'Asadores', 'Muebles'];

  const filteredProducts = filter === 'Todos' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <section className="py-24 px-6 md:px-12 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl font-heading font-bold mb-4">NUESTROS TRABAJOS</h2>
            <div className="h-1 w-24 bg-orange-600"></div>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-xs uppercase font-bold transition-all ${
                  filter === cat 
                    ? 'bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.3)]' 
                    : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGallery;
