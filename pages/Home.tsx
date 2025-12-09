
import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { ArrowRight, Shield, Star, CheckCircle, PenTool, Tv, Camera, Laptop, Activity, ShoppingBag, Users } from 'lucide-react';

// Map string icon names to components for dynamic rendering
const Icons: any = {
  ShieldCheck: Shield,
  PenTool: PenTool,
  Tv: Tv,
  Camera: Camera,
  Laptop: Laptop,
  BatteryCharging: Activity,
  Map: CheckCircle
};

const AnimatedCounter = ({ end, label }: { end: number, label: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="animate-fade-in-up">
      <div className="text-4xl font-bold text-primary mb-2 flex justify-center">
        {count}+
      </div>
      <div className="text-gray-500 text-sm uppercase tracking-wide">{label}</div>
    </div>
  );
};

const Home = () => {
  const { config } = useSite();
  const { sectionVisibility } = config;

  return (
    <div>
      {/* Hero Section */}
      {sectionVisibility.hero && (
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <img 
              src={config.hero.image} 
              alt="Hero Background" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/40"></div>
          </div>
          <div className="container mx-auto px-4 relative z-10 text-white text-center md:text-left">
            <div className="max-w-2xl animate-fade-in-up">
              <span className="inline-block py-1 px-3 rounded-full bg-secondary text-white text-xs font-bold tracking-wider mb-4">
                #1 IN UTTAR PRADESH
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                {config.hero.title}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200">
                {config.hero.subtitle}
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                <Link to="/contact" className="bg-primary hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/30 text-center">
                  Get Free Quote
                </Link>
                <a href={`https://wa.me/${config.socials.whatsapp}`} target="_blank" rel="noreferrer" className="bg-[#25D366] hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold transition-all text-center flex items-center justify-center gap-2">
                   WhatsApp Chat
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Stats Counter */}
      {sectionVisibility.stats && (
        <section className="py-12 bg-white -mt-10 relative z-20 container mx-auto px-4">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-gray-100">
             <AnimatedCounter end={config.stats.years} label="Years of Excellence" />
             <AnimatedCounter end={config.stats.clients} label="Happy Clients" />
             <AnimatedCounter end={config.stats.installs} label="CCTV Installations" />
          </div>
        </section>
      )}

      {/* Services Grid */}
      {sectionVisibility.services && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Premium Services</h2>
              <div className="w-20 h-1 bg-secondary mx-auto mb-4"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">From securing your premises to repairing your daily gadgets, we provide comprehensive electronic solutions.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {config.services.map((service) => {
                const Icon = Icons[service.icon] || Shield;
                return (
                  <div key={service.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group">
                    <div className="h-48 overflow-hidden relative">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-md text-primary">
                        <Icon size={24} />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-primary transition-colors">{service.title}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-3">{service.description}</p>
                      <Link to="/services" className="inline-flex items-center text-primary font-semibold hover:underline">
                        Learn More <ArrowRight size={16} className="ml-1" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {sectionVisibility.products && config.products && config.products.length > 0 && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
               <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Products</h2>
                  <p className="text-gray-500">Top selling security and power solutions.</p>
               </div>
               <Link to="/services" className="text-primary font-semibold hover:underline hidden md:block">View All</Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {config.products.map((product) => (
                <div key={product.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gray-50 rounded-lg mb-4 overflow-hidden relative group">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover mix-blend-multiply" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <a href={`https://wa.me/${config.socials.whatsapp}?text=I am interested in ${product.name}`} target="_blank" rel="noreferrer" className="bg-white text-gray-900 px-4 py-2 rounded-full font-bold text-sm">
                         Enquire Now
                       </a>
                    </div>
                  </div>
                  <div className="text-xs text-gray-400 mb-1">{product.category}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                     <span className="text-secondary font-bold">{product.price}</span>
                     <button className="text-gray-400 hover:text-primary"><ShoppingBag size={18} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About/Founder/Team */}
      {sectionVisibility.about && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <div className="relative">
                <img src="https://picsum.photos/600/600?grayscale" alt="Team" className="rounded-2xl shadow-2xl z-10 relative" />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary/10 rounded-full z-0"></div>
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full z-0"></div>
              </div>
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                {config.about.intro}
              </p>
              <blockquote className="border-l-4 border-secondary pl-4 italic text-gray-700 bg-white p-4 rounded-r-lg mb-8 shadow-sm">
                "{config.about.founderMessage}"
              </blockquote>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" /> <span>24/7 Support</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" /> <span>Certified Technicians</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" /> <span>Genuine Parts</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" /> <span>Best Price Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Team Section */}
      {sectionVisibility.team && config.team && config.team.length > 0 && (
         <section className="py-20 bg-white">
            <div className="container mx-auto px-4 text-center">
               <h2 className="text-3xl font-bold mb-12">Meet Our Experts</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                 {config.team.map((member) => (
                    <div key={member.id} className="group">
                       <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-4 border-gray-50 shadow-lg">
                          <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                       </div>
                       <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                       <p className="text-primary font-medium">{member.role}</p>
                    </div>
                 ))}
               </div>
            </div>
         </section>
      )}

      {/* Testimonials */}
      {sectionVisibility.testimonials && (
        <section className="py-20 bg-gray-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Client Testimonials</h2>
              <p className="text-gray-400">What our customers say about our service.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {config.testimonials.map((t) => (
                <div key={t.id} className="bg-gray-800 p-8 rounded-xl relative hover:bg-gray-750 transition-colors">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-300 italic mb-6">"{t.text}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center text-xl font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <span className="text-xs text-gray-500">{t.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
