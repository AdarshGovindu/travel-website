
import React from 'react';
import { Plane, Hotel, Globe, Map, Shield, CreditCard, Ship, Camera, Star } from 'lucide-react';
import { SERVICES } from '../constants';

const serviceIcons: Record<string, any> = {
  Plane: <Plane />,
  Hotel: <Hotel />,
  Globe: <Globe />,
  Map: <Map />
};

const Services: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="Luxury Service"
          />
          <div className="absolute inset-0 bg-navy/75" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Masterpiece Planning</h1>
          <p className="text-xl text-gray-300">AA Elite Travels handles every detail, so you only experience the joy.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((s) => (
            <div key={s.id} className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl hover:border-gold transition-all duration-300 group">
              <div className="w-16 h-16 bg-slate-50 text-gold rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gold group-hover:text-white transition-all transform group-hover:rotate-12">
                {React.cloneElement(serviceIcons[s.iconName] || <Star />, { className: "w-8 h-8" })}
              </div>
              <h3 className="text-xl font-bold text-navy mb-4">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {s.description}
              </p>
              <a href="#" className="text-gold font-bold text-sm uppercase tracking-widest flex items-center group/link">
                Learn More <span className="ml-2 transform group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Feature Section */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-md"><img src="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&q=80&w=300" className="rounded-xl w-full h-40 object-cover" /></div>
                <div className="bg-white p-6 rounded-2xl shadow-md"><img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=300" className="rounded-xl w-full h-64 object-cover" /></div>
              </div>
              <div className="space-y-6 mt-12">
                <div className="bg-white p-6 rounded-2xl shadow-md"><img src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?auto=format&fit=crop&q=80&w=300" className="rounded-xl w-full h-64 object-cover" /></div>
                <div className="bg-white p-6 rounded-2xl shadow-md"><img src="https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&q=80&w=300" className="rounded-xl w-full h-40 object-cover" /></div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-serif font-bold text-navy mb-8">Bespoke Travel Engineering</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-gold/10 text-gold rounded-lg"><Shield className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">VIP Protocol Management</h4>
                    <p className="text-sm text-gray-500">From tarmac greetings to high-security private transfers, we handle the logistics with absolute discretion.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-gold/10 text-gold rounded-lg"><CreditCard className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Elite Concierge Desk</h4>
                    <p className="text-sm text-gray-500">Hard-to-get reservations at Michelin-starred restaurants and front-row seats to global events.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-gold/10 text-gold rounded-lg"><Ship className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-navy mb-1">Luxury Yacht Charter</h4>
                    <p className="text-sm text-gray-500">Access our exclusive fleet of world-class superyachts in the Mediterranean and Caribbean.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
