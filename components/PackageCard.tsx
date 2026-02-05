
import React from 'react';
import { MapPin, Clock, ArrowRight } from 'lucide-react';
import { TourPackage } from '../types';

interface Props {
  pkg: TourPackage;
  onView: (pkg: TourPackage) => void;
}

const PackageCard: React.FC<Props> = ({ pkg, onView }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      <div className="relative h-72 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-navy px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
            {pkg.category}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center text-gold text-sm font-medium mb-2">
          <MapPin className="w-4 h-4 mr-1" />
          {pkg.location}
        </div>
        <h3 className="text-xl font-serif font-bold text-navy mb-3 group-hover:text-gold transition-colors">
          {pkg.title}
        </h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2">
          {pkg.description}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center text-gray-400 text-xs">
            <Clock className="w-4 h-4 mr-1" />
            {pkg.duration}
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-400 block">From</span>
            <span className="text-xl font-bold text-navy">${pkg.price.toLocaleString()}</span>
          </div>
        </div>
        
        <button 
          onClick={() => onView(pkg)}
          className="w-full mt-6 py-3 border border-navy group-hover:bg-navy group-hover:text-white rounded-xl transition-all flex items-center justify-center font-semibold text-sm"
        >
          View Itinerary <ArrowRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0" />
        </button>
      </div>
    </div>
  );
};

export default PackageCard;
