
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  whatsapp: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  mapUrl: string;
}

export interface SectionVisibility {
  hero: boolean;
  stats: boolean;
  services: boolean;
  products: boolean;
  about: boolean;
  team: boolean;
  testimonials: boolean;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  fontFamily: string;
  contact: ContactInfo;
  socials: SocialLinks;
  sectionVisibility: SectionVisibility;
  hero: {
    title: string;
    subtitle: string;
    image: string;
  };
  services: Service[];
  products: Product[];
  team: TeamMember[];
  blogs: BlogPost[];
  testimonials: Testimonial[];
  stats: {
    years: number;
    clients: number;
    installs: number;
  };
  about: {
    intro: string;
    founderMessage: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string;
  };
}
