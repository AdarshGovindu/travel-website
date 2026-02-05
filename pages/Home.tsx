
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, ShieldCheck, Globe, Play } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import PackageModal from '../components/PackageModal';
import BookingSuccess from '../components/BookingSuccess';
import { TOUR_PACKAGES, TESTIMONIALS } from '../constants';
import { TourPackage } from '../types';

const Home: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<TourPackage | null>(null);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);

  const handleBook = () => {
    setSelectedPackage(null);
    setShowBookingSuccess(true);
  };

  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover scale-105 animate-slow-zoom" 
            alt="Luxury Infinity Pool"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/30 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full text-white">
          <div className="max-w-3xl">
            <h5 className="text-gold font-bold tracking-[0.3em] uppercase mb-4 animate-fade-in-up">Elite Travel Experiences</h5>
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-tight mb-8 animate-fade-in-up delay-100">
              Luxury <br /> Beyond <br /><span className="text-gold italic">Imagination.</span>
            </h1>
            <p className="text-lg text-gray-100 mb-10 max-w-md animate-fade-in-up delay-200 leading-relaxed shadow-sm">
              Discover the world's most exclusive destinations with AA Elite Travels. Bespoke itineraries designed for the modern connoisseur.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up delay-300">
              <Link to="/packages" className="bg-gold hover:bg-gold-dark text-white px-8 py-4 rounded-full font-bold transition-all shadow-xl hover:shadow-2xl flex items-center justify-center">
                Explore Packages <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <button className="flex items-center space-x-3 group">
                <div className="w-12 h-12 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-navy transition-all">
                  <Play className="w-5 h-5 fill-current" />
                </div>
                <span className="font-semibold">Watch Experience</span>
              </button>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 right-10 hidden lg:flex space-x-12 bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl">
          <div>
            <span className="block text-3xl font-bold font-serif text-gold">150+</span>
            <span className="text-xs text-white/70 uppercase tracking-widest">Destinations</span>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div>
            <span className="block text-3xl font-bold font-serif text-gold">12k+</span>
            <span className="text-xs text-white/70 uppercase tracking-widest">Happy Travellers</span>
          </div>
          <div className="w-px h-12 bg-white/20" />
          <div>
            <span className="block text-3xl font-bold font-serif text-gold">25+</span>
            <span className="text-xs text-white/70 uppercase tracking-widest">Years of Trust</span>
          </div>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h5 className="text-gold font-bold tracking-widest uppercase mb-2">Exquisite Choices</h5>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy">Featured Destinations</h2>
            </div>
            <Link to="/packages" className="text-navy font-bold flex items-center hover:text-gold transition-colors group mt-4 md:mt-0">
              View All Packages <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TOUR_PACKAGES.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} onView={setSelectedPackage} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Luxury Travel" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-3xl -z-10 animate-pulse" />
              <div className="absolute top-10 -left-10 glass-card p-6 rounded-2xl shadow-xl flex items-center space-x-4 max-w-xs">
                <div className="bg-gold p-3 rounded-full text-white">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-navy">Top Rated Agency</h4>
                  <p className="text-xs text-gray-500">Excellence Award 2024</p>
                </div>
              </div>
            </div>
            
            <div>
              <h5 className="text-gold font-bold tracking-widest uppercase mb-4">The AA Advantage</h5>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy mb-8 leading-tight">
                Why Travel with <br />AA Elite Travels?
              </h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <ShieldCheck className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-2">Maximum Security</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Your safety and comfort are our top priority. We offer comprehensive travel insurance and 24/7 support.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <Globe className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-2">Global Network</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Access exclusive hotels, lounges, and hidden gems across 150+ countries through our elite partners.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="bg-slate-50 p-4 rounded-2xl">
                    <Star className="w-8 h-8 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-navy mb-2">Personalized Service</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Every journey is tailor-made to your desires. We don't just book trips; we create experiences.</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="mt-12 inline-block bg-navy text-white px-10 py-4 rounded-full font-bold hover:bg-navy-light transition-all shadow-lg">
                Our Full Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h5 className="text-gold font-bold tracking-widest uppercase mb-4">Voices of Luxury</h5>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16">Global Recognition</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white/5 backdrop-blur-sm p-10 rounded-3xl border border-white/10 text-left relative group hover:bg-white/10 transition-all">
                <div className="flex items-center space-x-4 mb-8">
                  <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-gold" />
                  <div>
                    <h4 className="font-bold text-lg">{t.name}</h4>
                    <p className="text-gold text-xs font-medium uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 italic text-lg leading-relaxed">"{t.text}"</p>
                <div className="flex text-gold mt-6">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current text-gold" />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover" alt="CTA BG" />
          <div className="absolute inset-0 bg-navy/60 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Ready for your next masterpiece journey?</h2>
          <p className="text-lg text-gray-200 mb-12">Join our inner circle of travellers and experience the world as it was meant to be seen.</p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/contact" className="bg-gold hover:bg-gold-dark text-white px-10 py-4 rounded-full font-bold shadow-2xl transform hover:scale-105 transition-all">
              Plan My Trip
            </Link>
            <Link to="/packages" className="bg-white hover:bg-slate-100 text-navy px-10 py-4 rounded-full font-bold shadow-2xl transform hover:scale-105 transition-all">
              View All Tours
            </Link>
          </div>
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

export default Home;
