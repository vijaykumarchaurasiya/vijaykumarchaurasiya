
import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { Save, RefreshCw, Layout, Type, Image as ImageIcon, Briefcase, FileText, Settings, Globe, Share2, Users, ShoppingBag, Eye, EyeOff } from 'lucide-react';

const Admin = () => {
  const { config, updateConfig, resetToDefault } = useSite();
  const [activeTab, setActiveTab] = useState('general');
  const [tempConfig, setTempConfig] = useState(config);

  const handleSave = () => {
    updateConfig(tempConfig);
    alert('Changes saved successfully!');
  };

  const handleDeepChange = (path: string[], value: any) => {
    setTempConfig(prev => {
       const newObj = JSON.parse(JSON.stringify(prev));
       let ref = newObj;
       for(let i=0; i<path.length-1; i++) {
         ref = ref[path[i]];
       }
       ref[path[path.length-1]] = value;
       return newObj;
    });
  };

  const tabs = [
    { id: 'general', label: 'General Info', icon: Globe },
    { id: 'layout', label: 'Layout & Visibility', icon: Eye },
    { id: 'theme', label: 'Theme & Font', icon: Layout },
    { id: 'hero', label: 'Hero Banner', icon: ImageIcon },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'products', label: 'Products', icon: ShoppingBag },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'blog', label: 'Blog Posts', icon: FileText },
    { id: 'socials', label: 'Social Media', icon: Share2 },
    { id: 'seo', label: 'SEO Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* Sidebar */}
      <div className="w-full md:w-64 bg-gray-900 text-white flex-shrink-0">
        <div className="p-6 font-bold text-xl border-b border-gray-800">Admin Panel</div>
        <nav className="p-4 flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 md:gap-0">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 md:w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium whitespace-nowrap ${activeTab === tab.id ? 'bg-primary text-white' : 'hover:bg-gray-800 text-gray-400'}`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </nav>
        <div className="p-4 mt-auto border-t border-gray-800 hidden md:block">
           <button onClick={resetToDefault} className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300">
             <RefreshCw size={12} /> Reset Website Data
           </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow p-4 md:p-8 overflow-y-auto h-screen">
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h2 className="text-2xl font-bold text-gray-800">{tabs.find(t => t.id === activeTab)?.label}</h2>
          <div className="flex gap-4">
            <button 
                onClick={resetToDefault}
                className="md:hidden flex items-center gap-2 text-sm text-red-500 border border-red-200 px-4 py-2 rounded-lg"
            >
                <RefreshCw size={16} /> Reset
            </button>
            <button 
                onClick={handleSave}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-semibold shadow-md transition-transform active:scale-95"
            >
                <Save size={18} /> Save Changes
            </button>
          </div>
        </header>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 max-w-5xl">
          
          {activeTab === 'general' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
                  <input 
                    value={tempConfig.siteName} 
                    onChange={e => setTempConfig({...tempConfig, siteName: e.target.value})}
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label>
                  <input 
                    value={tempConfig.tagline} 
                    onChange={e => setTempConfig({...tempConfig, tagline: e.target.value})}
                    className="w-full p-2 border rounded focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
              <div className="border-t pt-6">
                <h3 className="font-bold mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <input 
                      value={tempConfig.contact.phone}
                      onChange={e => handleDeepChange(['contact', 'phone'], e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      value={tempConfig.contact.email}
                      onChange={e => handleDeepChange(['contact', 'email'], e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <input 
                      value={tempConfig.contact.address}
                      onChange={e => handleDeepChange(['contact', 'address'], e.target.value)}
                      className="w-full p-2 border rounded"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Map Embed URL</label>
                    <input 
                      value={tempConfig.contact.mapUrl}
                      onChange={e => handleDeepChange(['contact', 'mapUrl'], e.target.value)}
                      className="w-full p-2 border rounded text-gray-500 text-xs"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'layout' && (
            <div className="space-y-6">
               <p className="text-gray-500 mb-4">Toggle visibility of sections on the Home Page.</p>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {Object.entries(tempConfig.sectionVisibility || {}).map(([key, isVisible]) => (
                    <div key={key} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg border">
                       <span className="capitalize font-medium text-gray-700">{key} Section</span>
                       <button
                         onClick={() => {
                            const newVis = { ...tempConfig.sectionVisibility, [key]: !isVisible };
                            setTempConfig({...tempConfig, sectionVisibility: newVis});
                         }}
                         className={`p-2 rounded-full transition-colors ${isVisible ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}
                       >
                         {isVisible ? <Eye size={20} /> : <EyeOff size={20} />}
                       </button>
                    </div>
                 ))}
               </div>
            </div>
          )}

          {activeTab === 'theme' && (
            <div className="space-y-6">
              <p className="text-gray-500 text-sm">Customize the look and feel of your website.</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Primary Color</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="color" 
                      value={tempConfig.primaryColor} 
                      onChange={e => setTempConfig({...tempConfig, primaryColor: e.target.value})}
                      className="h-12 w-24 p-1 rounded cursor-pointer"
                    />
                    <span className="font-mono bg-gray-100 px-3 py-1 rounded text-xs">{tempConfig.primaryColor}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Color</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="color" 
                      value={tempConfig.secondaryColor} 
                      onChange={e => setTempConfig({...tempConfig, secondaryColor: e.target.value})}
                      className="h-12 w-24 p-1 rounded cursor-pointer"
                    />
                    <span className="font-mono bg-gray-100 px-3 py-1 rounded text-xs">{tempConfig.secondaryColor}</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Font Family</label>
                  <select 
                     value={tempConfig.fontFamily} 
                     onChange={e => setTempConfig({...tempConfig, fontFamily: e.target.value})}
                     className="w-full p-3 border rounded bg-white"
                  >
                     <option value="Inter">Inter (Clean)</option>
                     <option value="Roboto">Roboto (Professional)</option>
                     <option value="Poppins">Poppins (Modern)</option>
                     <option value="Lato">Lato (Friendly)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
             <div className="space-y-6">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Banner Title</label>
                  <input 
                    value={tempConfig.hero.title}
                    onChange={e => handleDeepChange(['hero', 'title'], e.target.value)}
                    className="w-full p-2 border rounded"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Banner Subtitle</label>
                  <textarea 
                    value={tempConfig.hero.subtitle}
                    onChange={e => handleDeepChange(['hero', 'subtitle'], e.target.value)}
                    className="w-full p-2 border rounded h-24"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Background Image URL</label>
                  <input 
                    value={tempConfig.hero.image}
                    onChange={e => handleDeepChange(['hero', 'image'], e.target.value)}
                    className="w-full p-2 border rounded text-gray-500 text-sm"
                  />
                  <img src={tempConfig.hero.image} alt="Preview" className="h-32 w-full object-cover mt-2 rounded" />
               </div>
             </div>
          )}

          {activeTab === 'services' && (
             <div className="space-y-8">
               {tempConfig.services.map((service, idx) => (
                 <div key={service.id} className="border p-4 rounded-lg bg-gray-50 relative">
                   <h4 className="font-bold mb-4 text-primary">Service #{idx + 1}</h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input 
                        value={service.title} 
                        onChange={e => {
                           const newServices = [...tempConfig.services];
                           newServices[idx].title = e.target.value;
                           setTempConfig({...tempConfig, services: newServices});
                        }}
                        className="p-2 border rounded"
                        placeholder="Service Title"
                      />
                       <input 
                        value={service.image} 
                        onChange={e => {
                           const newServices = [...tempConfig.services];
                           newServices[idx].image = e.target.value;
                           setTempConfig({...tempConfig, services: newServices});
                        }}
                        className="p-2 border rounded"
                        placeholder="Image URL"
                      />
                      <textarea 
                        value={service.description} 
                        onChange={e => {
                           const newServices = [...tempConfig.services];
                           newServices[idx].description = e.target.value;
                           setTempConfig({...tempConfig, services: newServices});
                        }}
                        className="p-2 border rounded col-span-2"
                        placeholder="Description"
                        rows={2}
                      />
                   </div>
                 </div>
               ))}
             </div>
          )}

          {activeTab === 'products' && (
             <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {(tempConfig.products || []).map((product, idx) => (
                     <div key={product.id || idx} className="flex gap-4 border p-4 rounded bg-gray-50 items-start">
                        <div className="w-16 h-16 bg-gray-200 flex-shrink-0 rounded overflow-hidden">
                           <img src={product.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-2">
                           <input 
                             value={product.name}
                             onChange={e => {
                                const newProducts = [...(tempConfig.products || [])];
                                newProducts[idx].name = e.target.value;
                                setTempConfig({...tempConfig, products: newProducts});
                             }}
                             className="p-2 border rounded text-sm font-bold"
                             placeholder="Product Name"
                           />
                           <input 
                             value={product.price}
                             onChange={e => {
                                const newProducts = [...(tempConfig.products || [])];
                                newProducts[idx].price = e.target.value;
                                setTempConfig({...tempConfig, products: newProducts});
                             }}
                             className="p-2 border rounded text-sm"
                             placeholder="Price"
                           />
                           <input 
                             value={product.image}
                             onChange={e => {
                                const newProducts = [...(tempConfig.products || [])];
                                newProducts[idx].image = e.target.value;
                                setTempConfig({...tempConfig, products: newProducts});
                             }}
                             className="p-2 border rounded text-xs text-gray-500 md:col-span-2"
                             placeholder="Image URL"
                           />
                        </div>
                     </div>
                  ))}
                </div>
                <button className="text-primary text-sm font-semibold">+ Add Product (Demo)</button>
             </div>
          )}

          {activeTab === 'team' && (
             <div className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  {(tempConfig.team || []).map((member, idx) => (
                     <div key={member.id || idx} className="flex gap-4 border p-4 rounded bg-gray-50 items-center">
                        <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
                           <img src={member.image} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-2">
                           <input 
                             value={member.name}
                             onChange={e => {
                                const newTeam = [...(tempConfig.team || [])];
                                newTeam[idx].name = e.target.value;
                                setTempConfig({...tempConfig, team: newTeam});
                             }}
                             className="p-2 border rounded text-sm font-bold"
                             placeholder="Name"
                           />
                           <input 
                             value={member.role}
                             onChange={e => {
                                const newTeam = [...(tempConfig.team || [])];
                                newTeam[idx].role = e.target.value;
                                setTempConfig({...tempConfig, team: newTeam});
                             }}
                             className="p-2 border rounded text-sm"
                             placeholder="Role"
                           />
                        </div>
                     </div>
                  ))}
                </div>
             </div>
          )}

          {activeTab === 'blog' && (
             <div className="space-y-8">
               {tempConfig.blogs.map((post, idx) => (
                 <div key={post.id} className="border p-4 rounded-lg bg-gray-50">
                   <div className="mb-2 flex justify-between">
                      <span className="font-bold text-gray-700">Post #{idx+1}</span>
                      <span className="text-xs bg-white px-2 py-1 rounded border">{post.date}</span>
                   </div>
                   <div className="space-y-3">
                      <input 
                        value={post.title} 
                        onChange={e => {
                           const newBlogs = [...tempConfig.blogs];
                           newBlogs[idx].title = e.target.value;
                           setTempConfig({...tempConfig, blogs: newBlogs});
                        }}
                        className="w-full p-2 border rounded font-semibold"
                        placeholder="Post Title"
                      />
                      <input 
                        value={post.category} 
                        onChange={e => {
                           const newBlogs = [...tempConfig.blogs];
                           newBlogs[idx].category = e.target.value;
                           setTempConfig({...tempConfig, blogs: newBlogs});
                        }}
                        className="w-full p-2 border rounded text-sm"
                        placeholder="Category"
                      />
                      <textarea 
                        value={post.excerpt} 
                        onChange={e => {
                           const newBlogs = [...tempConfig.blogs];
                           newBlogs[idx].excerpt = e.target.value;
                           setTempConfig({...tempConfig, blogs: newBlogs});
                        }}
                        className="w-full p-2 border rounded"
                        placeholder="Excerpt"
                        rows={2}
                      />
                   </div>
                 </div>
               ))}
             </div>
          )}

          {activeTab === 'socials' && (
             <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                      <input 
                        value={tempConfig.socials.whatsapp}
                        onChange={e => handleDeepChange(['socials', 'whatsapp'], e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                      <input 
                        value={tempConfig.socials.facebook}
                        onChange={e => handleDeepChange(['socials', 'facebook'], e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                      <input 
                        value={tempConfig.socials.instagram}
                        onChange={e => handleDeepChange(['socials', 'instagram'], e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label>
                      <input 
                        value={tempConfig.socials.youtube}
                        onChange={e => handleDeepChange(['socials', 'youtube'], e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn URL</label>
                      <input 
                        value={tempConfig.socials.linkedin}
                        onChange={e => handleDeepChange(['socials', 'linkedin'], e.target.value)}
                        className="w-full p-2 border rounded"
                      />
                   </div>
                </div>
             </div>
          )}
          
          {activeTab === 'seo' && (
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                   <input 
                     value={tempConfig.seo.metaTitle}
                     onChange={e => handleDeepChange(['seo', 'metaTitle'], e.target.value)}
                     className="w-full p-2 border rounded"
                   />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                   <textarea 
                     value={tempConfig.seo.metaDescription}
                     onChange={e => handleDeepChange(['seo', 'metaDescription'], e.target.value)}
                     className="w-full p-2 border rounded h-24"
                   />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-1">Keywords</label>
                   <input 
                     value={tempConfig.seo.keywords}
                     onChange={e => handleDeepChange(['seo', 'keywords'], e.target.value)}
                     className="w-full p-2 border rounded"
                   />
                </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
