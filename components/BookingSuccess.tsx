
import React, { useEffect } from 'react';
import { Check, ShieldCheck, Star, X } from 'lucide-react';

interface Props {
  isVisible: boolean;
  onClose: () => void;
}

const BookingSuccess: React.FC<Props> = ({ isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-navy/80 backdrop-blur-xl animate-fade-in" />
      
      <div className="relative bg-white p-10 rounded-[40px] shadow-2xl max-w-md w-full text-center animate-bounce-in">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-navy">
          <X className="w-6 h-6" />
        </button>
        
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-pulse">
          <Check className="w-12 h-12 text-green-600" />
        </div>
        
        <h2 className="text-3xl font-serif font-bold text-navy mb-4">Reservation Initiated</h2>
        <p className="text-gray-500 mb-8">
          Thank you for choosing AA Elite Travels. Our senior concierge has been notified and will contact you within the hour to finalize your masterpiece journey.
        </p>
        
        <div className="bg-slate-50 p-6 rounded-2xl flex items-center justify-center space-x-3 mb-8">
          <ShieldCheck className="w-6 h-6 text-gold" />
          <span className="text-sm font-bold text-navy uppercase tracking-widest">Elite Member Protocol Active</span>
        </div>

        <div className="flex justify-center space-x-1 mb-2">
          {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current text-gold" />)}
        </div>
        <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">5-Star Luxury Standard</p>
      </div>
    </div>
  );
};

export default BookingSuccess;
