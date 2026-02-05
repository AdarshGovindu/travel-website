
import React, { useState } from 'react';
import PackageCard from '../components/PackageCard';
import PackageModal from '../components/PackageModal';
import BookingSuccess from '../components/BookingSuccess';
import { TOUR_PACKAGES } from '../constants';
import { TourPackage } from '../types';
import { Search, SlidersHorizontal } from 'lucide-react';

const Packages: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'domestic' | 'international'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  const filteredPackages = TOUR_PACKAGES.filter(p => {
    const matchesFilter = filter === 'all' || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleBook = () => {
    setSelectedPackage(null);
    setShowBookingSuccess(true);
  };

  return (
    <div className="pb-24 pt-20">
      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="World Destinations"
          />
          <div className="absolute inset-0 bg-navy/60" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-4 text-shadow-lg">Exotic Escapes</h1>
          <p className="text-gold uppercase tracking-[0.2em] font-semibold text-sm">Curated journeys by AA Elite Travels</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-[-40px]">
        {/* Filters & Search */}
        <div className="bg-white p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-6 items-center justify-between border border-gray-100 relative z-20">
          <div className="flex space-x-2 bg-slate-100 p-1 rounded-xl w-full md:w-auto">
            {['all', 'domestic', 'international'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f as any)}
                className={`flex-grow md:flex-none px-6 py-2 rounded-lg text-sm font-bold capitalize transition-all ${filter === f ? 'bg-white text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="relative w-full md:max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search destinations..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-gray-100 rounded-xl py-3 pl-10 pr-4 outline-none focus:ring-2 focus:ring-gold transition-all"
            />
          </div>

          <button className="flex items-center space-x-2 text-navy font-bold hover:text-gold transition-colors">
            <SlidersHorizontal className="w-5 h-5" />
            <span>Advanced Filters</span>
          </button>
        </div>

        {/* Results */}
        <div className="mt-16">
          <p className="text-gray-500 mb-8 font-medium">Showing {filteredPackages.length} exquisite experiences</p>
          {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {filteredPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} onView={setSelectedPackage} />
              ))}
            </div>
          ) : (
            <div className="text-center py-32">
              <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-navy mb-2">No results found</h3>
              <p className="text-gray-500">Try adjusting your search or filters to find your next escape.</p>
              <button onClick={() => {setFilter('all'); setSearchTerm('');}} className="mt-8 text-gold font-bold underline">Clear all filters</button>
            </div>
          )}
        </div>
      </section>

      {/* Overlays */}
      <PackageModal 
        pkg={selectedPackage} 
        isOpen={!!selectedPackage} 
        onClose={() => setSelectedPackage(null)} 
        onBook={handleBook}
      />
      <BookingSuccess 
        isVisible={showBookingSuccess} 
        onClose={() => setShowBookingSuccess(false)} 
      />
    </div>
  );
};

export default Packages;
