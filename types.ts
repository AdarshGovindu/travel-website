
export interface TourPackage {
  id: string;
  title: string;
  location: string;
  price: number;
  duration: string;
  image: string;
  category: 'domestic' | 'international';
  description: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  image: string;
}
