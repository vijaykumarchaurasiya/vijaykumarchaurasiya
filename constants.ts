
import { SiteConfig } from './types';

export const DEFAULT_CONFIG: SiteConfig = {
  siteName: "Vijay Electronics",
  tagline: "International Electronics Sale & Service | CCTV Camera Experts",
  primaryColor: "#0284c7", // Sky 600
  secondaryColor: "#ea580c", // Orange 600
  fontFamily: "Inter",
  contact: {
    phone: "8090090051",
    email: "support@vijayelectronics.in",
    address: "Unnao, Uttar Pradesh, India - All India Service Available",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.87654321!2d80.48!3d26.54!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDMydzM0LjIiTiA4MMKwMjgnNDguMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
  },
  socials: {
    facebook: "https://facebook.com/vijaychaurasiya",
    instagram: "https://instagram.com/vijayelectronics1",
    youtube: "https://www.youtube.com/@vijayelectronics-v6e",
    linkedin: "https://linkedin.com/in/vijay-electronics",
    whatsapp: "8090090051"
  },
  sectionVisibility: {
    hero: true,
    stats: true,
    services: true,
    products: true,
    about: true,
    team: true,
    testimonials: true
  },
  hero: {
    title: "Secure Your World with Advanced Technology",
    subtitle: "Premium CCTV Installation, Electronics Repair, and Sales across India.",
    image: "https://picsum.photos/1920/1080?grayscale"
  },
  stats: {
    years: 15,
    clients: 1200,
    installs: 5000
  },
  about: {
    intro: "Vijay Electronics is a premier provider of electronic solutions and security systems. Established with a vision to bring international quality service to local markets, we specialize in end-to-end electronics care.",
    founderMessage: "Our mission is to ensure every home and business is secure and every device is running at peak performance. We believe in quality, trust, and speed."
  },
  services: [
    {
      id: "cctv",
      title: "CCTV Camera Sale & Installation",
      description: "HD, IP, and Wireless Camera setups for home and business. Remote viewing configuration included.",
      icon: "Camera",
      image: "https://picsum.photos/800/600?random=1"
    },
    {
      id: "tv-repair",
      title: "LED TV Repair",
      description: "Expert chip-level repair for all brands of LED, LCD, and Smart TVs.",
      icon: "Tv",
      image: "https://picsum.photos/800/600?random=2"
    },
    {
      id: "laptop",
      title: "Laptop & Desktop Service",
      description: "Hardware upgrades, software troubleshooting, and motherboard repairs.",
      icon: "Laptop",
      image: "https://picsum.photos/800/600?random=3"
    },
    {
      id: "power",
      title: "Inverter & Battery Solutions",
      description: "Sales and service of high-capacity inverters, batteries, and UPS systems.",
      icon: "BatteryCharging",
      image: "https://picsum.photos/800/600?random=4"
    },
    {
      id: "amc",
      title: "AMC Contracts",
      description: "Annual Maintenance Contracts for corporate offices and housing societies.",
      icon: "ShieldCheck",
      image: "https://picsum.photos/800/600?random=5"
    },
    {
      id: "survey",
      title: "Site Survey & Planning",
      description: "Professional site analysis for optimal camera placement and security coverage.",
      icon: "Map",
      image: "https://picsum.photos/800/600?random=6"
    }
  ],
  products: [
    {
      id: "1",
      name: "4K Dome Camera",
      price: "Call for Price",
      image: "https://picsum.photos/400/400?random=10",
      category: "CCTV"
    },
    {
      id: "2",
      name: "Wireless IP Camera",
      price: "₹3,500",
      image: "https://picsum.photos/400/400?random=11",
      category: "CCTV"
    },
    {
      id: "3",
      name: "Luminous Inverter",
      price: "₹8,500",
      image: "https://picsum.photos/400/400?random=12",
      category: "Power"
    },
    {
      id: "4",
      name: "1TB Surveillance HDD",
      price: "₹4,200",
      image: "https://picsum.photos/400/400?random=13",
      category: "Accessories"
    }
  ],
  team: [
    {
      id: "1",
      name: "Vijay Chaurasiya",
      role: "Founder & Lead Engineer",
      image: "https://picsum.photos/300/300?random=20"
    },
    {
      id: "2",
      name: "Amit Kumar",
      role: "Senior Technician",
      image: "https://picsum.photos/300/300?random=21"
    },
    {
      id: "3",
      name: "Raj Singh",
      role: "Installation Expert",
      image: "https://picsum.photos/300/300?random=22"
    }
  ],
  blogs: [
    {
      id: "1",
      title: "Top 5 CCTV Cameras for Home Security in 2025",
      excerpt: "Protecting your family is easier than ever with these AI-powered cameras.",
      content: "Full content about CCTV cameras...",
      date: "2025-05-15",
      category: "Security",
      image: "https://picsum.photos/800/400?random=7"
    },
    {
      id: "2",
      title: "Why Your Inverter Battery Needs Maintenance",
      excerpt: "Extend the life of your power backup with these simple tips.",
      content: "Maintenance tips...",
      date: "2025-04-20",
      category: "Maintenance",
      image: "https://picsum.photos/800/400?random=8"
    }
  ],
  testimonials: [
    {
      id: "1",
      name: "Rahul Sharma",
      role: "Business Owner",
      text: "Excellent CCTV installation service. The team was professional and the wiring is neat.",
      rating: 5
    },
    {
      id: "2",
      name: "Priya Singh",
      role: "Homeowner",
      text: "Fixed my LED TV in 24 hours. Highly recommended for quick service in Unnao.",
      rating: 5
    }
  ],
  seo: {
    metaTitle: "Vijay Electronics | CCTV & Repair Experts",
    metaDescription: "Best Electronics Sale & Service in Unnao & India. CCTV Installation, TV Repair, Laptop Service. Call 8090090051.",
    keywords: "CCTV, Electronics Repair, Unnao, LED TV Repair, Laptop Service"
  }
};
