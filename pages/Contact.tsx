import React from 'react';
import { useSite } from '../context/SiteContext';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const { config } = useSite();

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Form */}
          <div>
            <span className="text-secondary font-bold tracking-wider text-sm uppercase mb-2 block">Get In Touch</span>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">We'd Love To Hear From You</h1>
            <p className="text-gray-600 mb-8">Whether you need a CCTV quote, a repair service, or just have a question, our team is ready to assist you.</p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Phone</h4>
                  <p className="text-gray-600">{config.contact.phone}</p>
                  <p className="text-xs text-green-600">Available on WhatsApp</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email</h4>
                  <p className="text-gray-600">{config.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Headquarters</h4>
                  <p className="text-gray-600">{config.contact.address}</p>
                </div>
              </div>
            </div>

            <form className="space-y-4 bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <h3 className="font-bold text-lg mb-2">Send Message</h3>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary" />
                <input type="tel" placeholder="Phone" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary" />
              <textarea placeholder="How can we help?" rows={4} className="w-full p-3 rounded-lg border border-gray-200 focus:outline-none focus:border-primary"></textarea>
              <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

          {/* Map & Areas */}
          <div className="flex flex-col h-full">
            <div className="bg-gray-100 rounded-2xl overflow-hidden h-[400px] mb-8 shadow-inner">
              <iframe 
                src={config.contact.mapUrl} 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen 
                loading="lazy"
                title="Google Map"
              ></iframe>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex-grow">
              <h3 className="font-bold text-xl mb-4 text-gray-900 border-b pb-2">Service Areas</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm text-gray-600">
                {['Unnao City', 'Shuklaganj', 'Kanpur Nagar', 'Lucknow', 'Bangarmau', 'Safipur', 'Purwa', 'Nawabganj', 'Delhi NCR', 'Mumbai', 'Bangalore', 'Chennai'].map((area) => (
                  <div key={area} className="flex items-center gap-2">
                    <MapPin size={12} className="text-secondary" /> {area}
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-blue-50 p-4 rounded-lg text-center">
                 <p className="text-primary font-bold">Pan-India Delivery for CCTV Equipment</p>
                 <p className="text-xs text-gray-500">Installation support via video call or partner network.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
