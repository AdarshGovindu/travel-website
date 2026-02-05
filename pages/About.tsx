
import React from 'react';
import { Target, Eye, Users, Award, ShieldCheck, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div>
      {/* Cinematic Hero Banner */}
      <section className="relative h-[75vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover scale-105 animate-pulse-slow" 
            alt="Elite Heritage Hotel"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/40 to-navy/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
          <h5 className="text-gold font-bold tracking-[0.4em] uppercase mb-6 animate-fade-in">Our Legacy</h5>
          <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 leading-tight">
            Heritage <span className="text-gold">&</span> <br /> Excellence
          </h1>
          <p className="text-xl text-gray-200 italic max-w-2xl mx-auto leading-relaxed border-l-2 border-gold pl-6">
            AA Elite Travels has been the silent architect of the world's most prestigious journeys since 1998.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl font-serif font-bold text-navy mb-8">Crafting the Impossible</h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                At AA Elite Travels, we don't just book trips; we engineer experiences. Our philosophy is rooted in the belief that true luxury is found in the details—the unspoken needs, the hidden paths, and the absolute privacy of our clients.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                From securing private audiences with local masters to organizing dinner under the stars in remote deserts, our global network ensures that your journey is as unique as your fingerprint.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                <div>
                  <h3 className="text-4xl font-bold text-gold mb-1 font-serif">25+</h3>
                  <p className="text-xs uppercase tracking-widest font-bold text-navy">Years of Mastery</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-gold mb-1 font-serif">150+</h3>
                  <p className="text-xs uppercase tracking-widest font-bold text-navy">Global Partners</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="grid grid-cols-2 gap-4 relative z-10">
                  <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-2xl mt-12" alt="Luxury Detail" />
                  <img src="https://images.unsplash.com/photo-1517840901100-8179e982ad91?auto=format&fit=crop&q=80&w=600" className="rounded-2xl shadow-2xl" alt="Elite Travel" />
                </div>
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-gold/10 rounded-full blur-3xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h5 className="text-gold font-bold tracking-widest uppercase mb-4">The AA Standard</h5>
            <h2 className="text-4xl font-serif font-bold text-navy">Our North Star</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-b-4 border-gold">
              <Award className="w-12 h-12 text-gold mb-6" />
              <h3 className="text-2xl font-serif font-bold text-navy mb-4">Precision</h3>
              <p className="text-gray-500 leading-relaxed">
                Every itinerary is triple-verified by our senior travel engineers to ensure perfection from departure to return.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-b-4 border-navy">
              <ShieldCheck className="w-12 h-12 text-navy mb-6" />
              <h3 className="text-2xl font-serif font-bold text-navy mb-4">Discretion</h3>
              <p className="text-gray-500 leading-relaxed">
                Our elite clients value privacy above all else. Our protocols ensure your identity and journey remain strictly confidential.
              </p>
            </div>
            <div className="bg-white p-12 rounded-3xl shadow-xl hover:shadow-2xl transition-all border-b-4 border-gold">
              <Heart className="w-12 h-12 text-gold mb-6" />
              <h3 className="text-2xl font-serif font-bold text-navy mb-4">Soul</h3>
              <p className="text-gray-500 leading-relaxed">
                Luxury without connection is empty. We find the soul of every destination through authentic local engagements.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
