
import React from 'react';
import { Plane, Hotel, Globe, ShieldCheck, Map, CreditCard, Ship, Camera } from 'lucide-react';
import { TourPackage, ServiceItem, GalleryItem, Testimonial } from './types';

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: '1',
    title: 'Santorini Sunset Bliss',
    location: 'Greece',
    price: 2499,
    duration: '7 Days / 6 Nights',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    description: 'Experience the world-famous sunsets and blue-domed churches of Santorini.'
  },
  {
    id: '2',
    title: 'Kyoto Zen Retreat',
    location: 'Japan',
    price: 3100,
    duration: '10 Days / 9 Nights',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    description: 'A spiritual journey through ancient temples and serene bamboo groves.'
  },
  {
    id: '3',
    title: 'Royal Rajasthan Heritage',
    location: 'India',
    price: 1800,
    duration: '8 Days / 7 Nights',
    image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&q=80&w=800',
    category: 'domestic',
    description: 'Relive the era of kings in palaces of Jaipur, Udaipur, and Jodhpur.'
  },
  {
    id: '4',
    title: 'Swiss Alps Expedition',
    location: 'Switzerland',
    price: 4200,
    duration: '6 Days / 5 Nights',
    image: 'https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    description: 'Luxury skiing and breathtaking mountain vistas in St. Moritz.'
  },
  {
    id: '5',
    title: 'Bali Tropical Escape',
    location: 'Indonesia',
    price: 1599,
    duration: '7 Days / 6 Nights',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    description: 'Ultimate relaxation in luxury villas surrounded by tropical jungles.'
  },
  {
    id: '6',
    title: 'Amalfi Coast Luxury',
    location: 'Italy',
    price: 3800,
    duration: '9 Days / 8 Nights',
    image: 'https://images.unsplash.com/photo-1444858291040-58f756a3bdd6?auto=format&fit=crop&q=80&w=800',
    category: 'international',
    description: 'Dramatic coastal drives and world-class dining overlooking the Tyrrhenian Sea.'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'First-Class Flight Booking',
    description: 'Seamless booking for private jets and commercial first-class travel worldwide.',
    iconName: 'Plane'
  },
  {
    id: 's2',
    title: 'Luxury Hotel Curations',
    description: 'Exclusive access to the worlds most prestigious hotels and hidden gems.',
    iconName: 'Hotel'
  },
  {
    id: 's3',
    title: 'Visa & Immigration Assistance',
    description: 'Comprehensive support for seamless entry into your dream destinations.',
    iconName: 'Globe'
  },
  {
    id: 's4',
    title: 'Custom Curated Itineraries',
    description: 'Bespoke travel plans tailored specifically to your unique preferences.',
    iconName: 'Map'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexandra Wright',
    role: 'Fashion Consultant',
    text: 'AA Tours curated the most impeccable honeymoon for us in the Maldives. Every detail was simply perfect.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Marcus Sterling',
    role: 'Tech Entrepreneur',
    text: 'Their attention to detail and level of service is unmatched. The Kyoto retreat was a life-changing experience.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', url: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=800', caption: 'Island Serenity', category: 'Beaches' },
  { id: 'g2', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800', caption: 'Mountain Majesty', category: 'Adventure' },
  { id: 'g3', url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=800', caption: 'Metropolis Lights', category: 'City' },
  { id: 'g4', url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800', caption: 'Cultural Essence', category: 'Culture' },
  { id: 'g5', url: 'https://images.unsplash.com/photo-1512100356956-c1227c3317bb?auto=format&fit=crop&q=80&w=800', caption: 'Historic Splendor', category: 'Culture' },
  { id: 'g6', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800', caption: 'Coastal Dream', category: 'Beaches' },
];
