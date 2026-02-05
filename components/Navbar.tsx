
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass } from 'lucide-react';
import BookingSuccess from './BookingSuccess';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Packages', path: '/packages' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleBookNow = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed w-full z-50 bg-navy shadow-xl py-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Compass className="w-8 h-8 text-gold" />
              <span className="text-xl font-serif font-bold tracking-tighter text-white">
                AA ELITE <span className="text-gold">TRAVELS</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-gold ${
                    location.pathname === link.path 
                      ? 'text-gold' 
                      : 'text-white/90'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <button 
                onClick={handleBookNow}
                className="bg-gold hover:bg-gold-dark text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-navy shadow-2xl absolute top-full left-0 w-full p-6 flex flex-col space-y-4 animate-fade-in-down border-t border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`text-lg font-medium border-b border-white/5 pb-2 ${
                  location.pathname === link.path ? 'text-gold' : 'text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={handleBookNow}
              className="bg-gold text-white text-center py-3 rounded-lg font-bold"
            >
              Book Now
            </button>
          </div>
        )}
      </nav>
      <BookingSuccess isVisible={showSuccess} onClose={() => setShowSuccess(false)} />
    </>
  );
};

export default Navbar;
