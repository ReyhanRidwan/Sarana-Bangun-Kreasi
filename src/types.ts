export interface Project {
  id: string;
  title: string;
  subTitle: string;
  challenge: string;
  solution: string;
  beforeUrl: string;
  afterUrl: string;
  gallery: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  iconName: string; // Used to dynamically map Lucide icons
  features: string[];
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl: string;
  date: string;
  readTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'layanan' | 'biaya' | 'waktu';
}
