
import React from 'react';
import { X, CheckCircle, Calendar, MapPin, Users, Zap, Star } from 'lucide-react';
import { TourPackage } from '../types';

interface Props {
  pkg: TourPackage | null;
  isOpen: boolean;
  onClose: () => void;
  onBook: () => void;
}

const PackageModal: React.FC<Props> = ({ pkg, isOpen, onClose, onBook }) => {
  if (!isOpen || !pkg) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-navy/90 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-5xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row animate-scale-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/20 hover:bg-white/40 text-white p-2 rounded-full backdrop-blur-md transition-all"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Side: Visuals */}
        <div className="md:w-1/2 relative h-64 md:h-auto">
          <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          <div className="absolute bottom-8 left-8 text-white">
            <div className="flex items-center space-x-2 text-gold mb-2">
              <MapPin className="w-5 h-5" />
              <span className="font-bold tracking-widest uppercase text-sm">{pkg.location}</span>
            </div>
            <h2 className="text-4xl font-serif font-bold">{pkg.title}</h2>
          </div>
        </div>

        {/* Right Side: Details */}
        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-bold">Package Duration</span>
              <p className="text-navy font-bold flex items-center mt-1">
                <Calendar className="w-4 h-4 mr-2 text-gold" /> {pkg.duration}
              </p>
            </div>
            <div className="text-right">
              <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-bold">Starting From</span>
              <p className="text-3xl font-bold text-navy mt-1">${pkg.price.toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-navy font-serif font-bold text-xl mb-4 border-b border-gray-100 pb-2">Experience Highlights</h4>
              <ul className="grid grid-cols-1 gap-3">
                <li className="flex items-center text-gray-600 text-sm">
                  <CheckCircle className="w-4 h-4 text-gold mr-3 shrink-0" /> First-class private airport transfers
                </li>
                <li className="flex items-center text-gray-600 text-sm">
                  <CheckCircle className="w-4 h-4 text-gold mr-3 shrink-0" /> 5-Star Luxury Suite Accommodation
                </li>
                <li className="flex items-center text-gray-600 text-sm">
                  <CheckCircle className="w-4 h-4 text-gold mr-3 shrink-0" /> Dedicated 24/7 Personal Concierge
                </li>
                <li className="flex items-center text-gray-600 text-sm">
                  <CheckCircle className="w-4 h-4 text-gold mr-3 shrink-0" /> Michelin-starred dining experiences
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-navy font-serif font-bold text-xl mb-4 border-b border-gray-100 pb-2">Sample Itinerary</h4>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <div className="text-gold font-bold italic shrink-0">Day 01</div>
                  <div className="text-sm text-gray-600">VIP Arrival & Champagne Welcome at the Grand Resort.</div>
                </div>
                <div className="flex space-x-4">
                  <div className="text-gold font-bold italic shrink-0">Day 02</div>
                  <div className="text-sm text-gray-600">Private guided exploration of hidden cultural landmarks.</div>
                </div>
                <div className="flex space-x-4">
                  <div className="text-gold font-bold italic shrink-0">Day 03</div>
                  <div className="text-sm text-gray-600">Leisure day with exclusive Spa & Wellness treatments.</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex space-x-4">
            <button 
              onClick={onBook}
              className="flex-grow bg-gold hover:bg-gold-dark text-white py-4 rounded-xl font-bold shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center space-x-2"
            >
              <Zap className="w-5 h-5" />
              <span>Book This Experience</span>
            </button>
            <button 
              onClick={onClose}
              className="px-6 py-4 border border-gray-200 rounded-xl text-navy font-bold hover:bg-gray-50 transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageModal;
