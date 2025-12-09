
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Linkedin, Shield, PenTool, LayoutDashboard } from 'lucide-react';
import { SiteProvider, useSite } from './context/SiteContext';
import { VoiceAgent } from './components/VoiceAgent';

// Import Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import ServiceAreas from './pages/ServiceAreas';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Header = () => {
  const { config } = useSite();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Service Areas', path: '/areas' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      <div className="bg-gray-900 text-white text-xs py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
           <div className="flex gap-4">
             <span className="flex items-center gap-1"><Phone size={12} /> {config.contact.phone}</span>
             <span className="flex items-center gap-1"><Mail size={12} /> {config.contact.email}</span>
           </div>
           <div className="flex gap-4">
              <a href={config.socials.facebook} target="_blank" rel="noreferrer"><Facebook size={12} /></a>
              <a href={config.socials.instagram} target="_blank" rel="noreferrer"><Instagram size={12} /></a>
              <a href={config.socials.youtube} target="_blank" rel="noreferrer"><Youtube size={12} /></a>
              <Link to="/admin" className="flex items-center gap-1 hover:text-primary"><LayoutDashboard size={12}/> Admin</Link>
           </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
             V
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-none">{config.siteName}</h1>
            <p className="text-[10px] text-gray-500 font-medium tracking-wider">SALES & SERVICES</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link key={link.name} to={link.path} className="text-gray-600 hover:text-primary font-medium transition-colors">
              {link.name}
            </Link>
          ))}
          <a href={`tel:${config.contact.phone}`} className="bg-primary text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
            Call Now
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-gray-700" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map(link => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-gray-700 font-medium py-2 border-b border-gray-100"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
             <Link to="/admin" className="text-gray-700 font-medium py-2 text-sm text-primary">Admin Dashboard</Link>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  const { config } = useSite();
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">{config.siteName}</h3>
          <p className="text-sm opacity-80 mb-6">{config.about.intro.substring(0, 100)}...</p>
          <div className="flex gap-4">
            <a href={config.socials.facebook} className="hover:text-primary"><Facebook /></a>
            <a href={config.socials.instagram} className="hover:text-primary"><Instagram /></a>
            <a href={config.socials.linkedin} className="hover:text-primary"><Linkedin /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Services</h4>
          <ul className="space-y-2 text-sm">
            {config.services.slice(0, 5).map(s => (
              <li key={s.id}><Link to="/services" className="hover:text-primary transition-colors">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-primary">Home</Link></li>
            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li><Link to="/admin" className="hover:text-primary">Admin Login</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="text-primary flex-shrink-0" /> {config.contact.address}</li>
            <li className="flex gap-3"><Phone size={18} className="text-primary flex-shrink-0" /> {config.contact.phone}</li>
            <li className="flex gap-3"><Mail size={18} className="text-primary flex-shrink-0" /> {config.contact.email}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-xs opacity-60">
        &copy; {new Date().getFullYear()} {config.siteName}. All rights reserved. Designed with AI.
      </div>
    </footer>
  );
};

const Layout = ({ children }: { children?: React.ReactNode }) => (
  <div className="min-h-screen flex flex-col font-sans text-gray-800">
    <Header />
    <main className="flex-grow">
      {children}
    </main>
    <Footer />
    <VoiceAgent />
    <a 
      href={`https://wa.me/${useSite().config.socials.whatsapp}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 20.21C10.43 20.21 8.92 19.78 7.62 19L7.32 18.82L3.92 19.71L4.85 16.4L4.66 16.1C3.83 14.78 3.39 13.25 3.39 11.69C3.39 7.08 7.27 3.32 12.05 3.32C14.38 3.32 16.57 4.23 18.21 5.87C19.85 7.5 20.76 9.69 20.76 12.02C20.76 16.63 16.88 20.21 12.05 20.21Z" />
      </svg>
    </a>
  </div>
);

const App = () => {
  return (
    <SiteProvider>
      <HashRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/areas" element={<ServiceAreas />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </HashRouter>
    </SiteProvider>
  );
};

export default App;
