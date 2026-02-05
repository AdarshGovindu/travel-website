
import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../constants';
import { Search, Eye } from 'lucide-react';

const Gallery: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(GALLERY_ITEMS.map(i => i.category)))];

  const filteredItems = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(i => i.category === filter);

  return (
    <div className="pb-24">
      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="Visual Stories"
          />
          <div className="absolute inset-0 bg-navy/65" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4">Visual Stories</h1>
          <p className="text-gold uppercase tracking-[0.2em] font-semibold text-sm">A glimpse into the AA Elite lifestyle</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${filter === c ? 'bg-navy text-white shadow-xl scale-105' : 'bg-white text-navy border border-gray-100 hover:border-gold'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="relative group overflow-hidden rounded-3xl cursor-pointer break-inside-avoid shadow-lg hover:shadow-2xl transition-all duration-500">
              <img src={item.url} alt={item.caption} className="w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-gold font-bold text-xs uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{item.category}</span>
                <h3 className="text-white text-2xl font-serif font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-200">{item.caption}</h3>
                <div className="mt-4 flex items-center text-white/70 text-sm space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-300">
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Pull */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-serif font-bold text-navy mb-4">Share Your Journey</h2>
          <p className="text-gold font-bold text-lg mb-12">#AAEliteTravels</p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
             {[...Array(6)].map((_, i) => (
               <div key={i} className="aspect-square bg-slate-100 overflow-hidden rounded-xl">
                 <img src={`https://picsum.photos/seed/${i+50}/400/400`} className="w-full h-full object-cover hover:opacity-80 transition-opacity cursor-pointer" />
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
