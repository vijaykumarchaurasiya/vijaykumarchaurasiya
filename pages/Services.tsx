import React from 'react';
import { useSite } from '../context/SiteContext';
import { Check, Phone } from 'lucide-react';

const Services = () => {
  const { config } = useSite();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">Professional electronics and security solutions delivered by experts.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 -mt-10">
        <div className="grid grid-cols-1 gap-12">
          {config.services.map((service, index) => (
            <div key={service.id} className={`bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2 h-64 md:h-auto">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
              </div>
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{service.description}</p>
                <ul className="space-y-3 mb-8">
                   <li className="flex items-center gap-3 text-gray-700">
                     <span className="bg-green-100 text-green-600 p-1 rounded-full"><Check size={14} /></span>
                     Professional Consultation
                   </li>
                   <li className="flex items-center gap-3 text-gray-700">
                     <span className="bg-green-100 text-green-600 p-1 rounded-full"><Check size={14} /></span>
                     Warranty Support
                   </li>
                   <li className="flex items-center gap-3 text-gray-700">
                     <span className="bg-green-100 text-green-600 p-1 rounded-full"><Check size={14} /></span>
                     On-site Service Available
                   </li>
                </ul>
                <a href={`tel:${config.contact.phone}`} className="inline-flex items-center justify-center gap-2 bg-secondary text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors w-max">
                  <Phone size={18} /> Book Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
