export interface TourPackage {
  id: string;
  title: string;
  image: string;
  price: string;
  duration: string;
  location: string;
  description: string;
  rating: number;
  highlights: string[];
}

export interface VisaService {
  country: string;
  price: string;
  processingTime: string;
  requirements: string[];
  description: string;
  image: string;
  popular?: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
}

export interface HotelProperty {
  name: string;
  location: string;
  rating: number;
  price: string;
  image: string;
  description: string;
  amenities: string[];
}
