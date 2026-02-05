
import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Instagram, Twitter } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div>
      {/* Hero Header */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover" 
            alt="Contact Us"
          />
          <div className="absolute inset-0 bg-navy/70" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">Global Reception</h1>
          <p className="text-xl text-gray-300">Our concierge team at AA Elite Travels awaits your command.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24 mt-[-80px] relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          {/* Info Panels */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-50 transform hover:-translate-y-1 transition-transform">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gold p-3 rounded-2xl text-white">
                  <Phone className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy">Call Us</h3>
              </div>
              <p className="text-gray-500 mb-1 font-medium">+1 (212) 555-0199 (Global)</p>
              <p className="text-gray-500 font-medium">+44 20 7946 0101 (London Office)</p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-50 transform hover:-translate-y-1 transition-transform">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gold p-3 rounded-2xl text-white">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy">Email Us</h3>
              </div>
              <p className="text-gray-500 mb-1 font-medium">concierge@aatours.com</p>
              <p className="text-gray-500 font-medium">partnerships@aatours.com</p>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-50 transform hover:-translate-y-1 transition-transform">
              <div className="flex items-center space-x-4 mb-6">
                <div className="bg-gold p-3 rounded-2xl text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif font-bold text-navy">Our HQs</h3>
              </div>
              <p className="text-gray-500 mb-4 leading-relaxed">102 Elite Plaza, Park Avenue, New York, NY 10016</p>
              <div className="flex items-center space-x-3 text-gold font-bold text-sm uppercase tracking-widest cursor-pointer hover:underline">
                <span>View on Map</span>
              </div>
            </div>

            <div className="bg-slate-50 p-10 rounded-3xl border border-dashed border-gray-200">
               <h4 className="font-serif font-bold text-navy mb-4">Consultation Hours</h4>
               <ul className="text-sm text-gray-500 space-y-2">
                 <li className="flex justify-between"><span>Mon - Fri:</span> <span>09:00 - 20:00</span></li>
                 <li className="flex justify-between"><span>Sat:</span> <span>10:00 - 16:00</span></li>
                 <li className="flex justify-between text-gold font-bold"><span>Sun:</span> <span>VIP Only</span></li>
               </ul>
            </div>
          </div>

          {/* Contact Form - Sticky on Large Screens */}
          <div className="lg:col-span-2 lg:sticky lg:top-32 h-fit bg-white p-12 rounded-3xl shadow-2xl border border-gray-50">
            <h2 className="text-3xl font-serif font-bold text-navy mb-8">Travel Inquiry Form</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Full Name</label>
                  <input type="text" className="w-full bg-slate-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-gold transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Email Address</label>
                  <input type="email" className="w-full bg-slate-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-gold transition-all" placeholder="john@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Preferred Destination</label>
                  <select className="w-full bg-slate-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-gold transition-all">
                    <option>Select a destination</option>
                    <option>Europe</option>
                    <option>Asia</option>
                    <option>Americas</option>
                    <option>Africa</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-navy">Number of Travellers</label>
                  <input type="number" className="w-full bg-slate-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-gold transition-all" placeholder="1" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-navy">Message / Special Requests</label>
                <textarea rows={5} className="w-full bg-slate-50 border border-gray-100 rounded-xl py-4 px-6 outline-none focus:ring-2 focus:ring-gold transition-all" placeholder="Tell us more about your dream trip..."></textarea>
              </div>

              <button className="bg-navy text-white w-full py-5 rounded-xl font-bold text-lg shadow-xl hover:bg-navy-light transform hover:-translate-y-1 transition-all flex items-center justify-center space-x-3">
                <span>Inquire Now</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-slate-100 relative grayscale hover:grayscale-0 transition-all duration-1000">
         <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover" />
         <div className="absolute inset-0 bg-navy/20" />
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="bg-white p-6 rounded-2xl shadow-2xl flex items-center space-x-4">
              <div className="w-12 h-12 bg-gold rounded-full animate-ping absolute -z-10" />
              <MapPin className="w-10 h-10 text-gold" />
              <div className="text-navy">
                 <p className="font-bold">Our Global HQ</p>
                 <p className="text-xs">102 Elite Plaza, New York</p>
              </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default Contact;
