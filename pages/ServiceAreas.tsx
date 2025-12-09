
import React from 'react';
import { useSite } from '../context/SiteContext';
import { MapPin, Truck, ShieldCheck, Navigation } from 'lucide-react';

const ServiceAreas = () => {
  const { config } = useSite();

  const areas = [
    { name: 'Unnao City', type: 'Hub', delay: 'Same Day' },
    { name: 'Shuklaganj', type: 'Primary', delay: '24 Hours' },
    { name: 'Kanpur Nagar', type: 'Primary', delay: '24 Hours' },
    { name: 'Lucknow', type: 'Secondary', delay: '48 Hours' },
    { name: 'Bangarmau', type: 'Secondary', delay: '48 Hours' },
    { name: 'Safipur', type: 'Secondary', delay: '48 Hours' },
    { name: 'Purwa', type: 'Secondary', delay: '48 Hours' },
    { name: 'Nawabganj', type: 'Secondary', delay: '48 Hours' },
    { name: 'Raebareli', type: 'Remote', delay: 'Schedule' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Service Locations</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Serving Unnao, Kanpur, Lucknow, and surrounding districts with premium electronics support.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 -mt-10">
        
        {/* Coverage Map Placeholder */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12 p-2">
            <div className="h-[400px] w-full bg-gray-200 rounded-xl overflow-hidden relative group">
               <iframe 
                src={config.contact.mapUrl} 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen 
                loading="lazy"
                title="Service Area Map"
                className="group-hover:opacity-90 transition-opacity"
              ></iframe>
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow text-gray-800 text-sm font-semibold">
                  <span className="w-2 h-2 bg-green-500 rounded-full inline-block mr-2"></span>
                  Active Coverage Zone
              </div>
            </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck size={28} />
                </div>
                <h3 className="font-bold text-lg mb-2">Home Service</h3>
                <p className="text-gray-600 text-sm">Technicians arrive at your doorstep equipped with tools and spare parts.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck size={28} />
                </div>
                <h3 className="font-bold text-lg mb-2">CCTV Installation</h3>
                <p className="text-gray-600 text-sm">Site survey and professional installation for homes, offices, and factories.</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 text-center">
                <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Navigation size={28} />
                </div>
                <h3 className="font-bold text-lg mb-2">Pan India Shipping</h3>
                <p className="text-gray-600 text-sm">We ship CCTV cameras and accessories all over India via courier.</p>
            </div>
        </div>

        {/* Locations Grid */}
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Local Service Areas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {areas.map((area, idx) => (
                <div key={idx} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all hover:border-primary group cursor-default">
                    <div className="flex justify-between items-start mb-2">
                        <MapPin size={20} className="text-gray-400 group-hover:text-primary transition-colors" />
                        <span className={`text-[10px] px-2 py-1 rounded-full font-bold uppercase ${
                            area.type === 'Hub' ? 'bg-primary/10 text-primary' : 
                            area.type === 'Primary' ? 'bg-green-100 text-green-700' : 
                            'bg-gray-100 text-gray-500'
                        }`}>
                            {area.type}
                        </span>
                    </div>
                    <h3 className="font-bold text-gray-800">{area.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">Est. Response: {area.delay}</p>
                </div>
            ))}
        </div>

        <div className="mt-16 bg-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Don't see your location?</h2>
            <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                We are expanding rapidly. Contact us to check if we can arrange a special visit for your requirements.
            </p>
            <a href={`tel:${config.contact.phone}`} className="inline-block bg-white text-blue-700 font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
                Call {config.contact.phone}
            </a>
        </div>
      </div>
    </div>
  );
};

export default ServiceAreas;
