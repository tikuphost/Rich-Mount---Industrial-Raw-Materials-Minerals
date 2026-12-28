import React, { useState } from 'react';
import { FileText, Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { BlogPost, SiteSectionsConfig } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { SafeImage } from './SafeImage';

interface BlogSectionProps {
  posts: BlogPost[];
  onSelectPost: (post: BlogPost) => void;
  sectionData?: SiteSectionsConfig['blog'];
}

export const BlogSection: React.FC<BlogSectionProps> = ({ posts, onSelectPost, sectionData }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const cfg = sectionData || INITIAL_SITE_SECTIONS.blog;

  const categories = ['All', 'Ores & Metallurgy', 'Industrial Minerals', 'Industrial Recycling', 'Renewable Fuel', 'Global Trade & Logistics'];

  const filteredPosts = posts.filter(post => {
    if (!post.isPublished) return false;
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog" className="py-16 sm:py-24 bg-[#F3EDE4]/55 relative border-t border-[#E4DACB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-[#C18A3D]" />
              <span>{cfg.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
              {cfg.heading}
            </h2>
            <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-1 max-w-2xl">
              {cfg.subtitle}
            </p>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#955D3F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#DFD2C0] rounded-full pl-10 pr-4 py-2 text-xs font-medium text-[#3A2B25] placeholder:text-[#5D3D30]/50 focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] shadow-2xs"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#314832] text-white shadow-xs'
                  : 'bg-white text-[#5D3D30] border border-[#DFD2C0] hover:bg-[#FAF8F5] hover:border-[#C18A3D] hover:text-[#3A2B25]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectPost(post)}
              className="group bg-white rounded-3xl border border-[#E4DACB] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:border-[#C18A3D] cursor-pointer"
            >
              {/* Cover Image */}
              <div className="relative aspect-16/10 overflow-hidden bg-[#3A2B25]">
                <SafeImage
                  src={post.image}
                  alt={post.title}
                  fallbackTitle={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold text-white">
                  <span className="text-[#E0B46A]">{post.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#F3EDE4]">
                    <Clock className="w-3 h-3 text-[#E0B46A]" />
                    {post.readTime}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#955D3F]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{post.publishedDate}</span>
                    <span>•</span>
                    <span className="text-[#5D3D30] font-medium">{post.author}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#3A2B25] group-hover:text-[#314832] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-[#5D3D30]/75 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read more link */}
                <div className="pt-3 border-t border-[#E4DACB]/70 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#314832] group-hover:text-[#955D3F] flex items-center gap-1 transition-colors">
                    <span>Read Full Paper</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <div className="flex items-center gap-1">
                    {post.tags.slice(0, 2).map((tag, i) => (
                      <span key={i} className="text-[10px] text-[#5D3D30] bg-[#F3EDE4] px-2 py-0.5 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
