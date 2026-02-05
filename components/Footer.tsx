
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Compass } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Compass className="w-8 h-8 text-gold" />
              <span className="text-2xl font-serif font-bold tracking-tighter uppercase">
                AA ELITE <span className="text-gold">TRAVELS</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Defining the gold standard in bespoke luxury travel. We curate experiences that transcend the ordinary and create memories that last a lifetime.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-navy-light rounded-full hover:bg-gold transition-colors text-white"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-navy-light rounded-full hover:bg-gold transition-colors text-white"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-navy-light rounded-full hover:bg-gold transition-colors text-white"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-navy-light rounded-full hover:bg-gold transition-colors text-white"><Linkedin className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-gold transition-colors">Our Story</Link></li>
              <li><Link to="/packages" className="hover:text-gold transition-colors">Luxury Packages</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Our Services</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Travel Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-gold">Destinations</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-gold transition-colors">Europe Grand Tours</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Asia Cultural Gems</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">African Safaris</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Caribbean Escapes</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Indian Royal Heritage</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6 text-gold">Reach Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span>102 Elite Plaza, Park Avenue, New York, NY 10016</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span>+1 (212) 555-0199</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span>concierge@aatours.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy-light pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} AA Elite Travels. All rights reserved. Crafted for the Elite.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
