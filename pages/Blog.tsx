import React from 'react';
import { useSite } from '../context/SiteContext';
import { Calendar, Tag, Share2 } from 'lucide-react';

const Blog = () => {
  const { config } = useSite();

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Latest Insights</h1>
          <p className="text-gray-400">News, tips, and updates from the world of electronics.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.blogs.map((post) => (
            <article key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow border border-gray-100 flex flex-col h-full">
              <div className="h-48 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1 text-primary"><Tag size={12} /> {post.category}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-primary cursor-pointer">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">{post.excerpt}</p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                  <button className="text-primary font-semibold text-sm hover:underline">Read Article</button>
                  <button className="text-gray-400 hover:text-gray-600"><Share2 size={16} /></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
