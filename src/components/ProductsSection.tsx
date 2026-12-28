import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ProductItem, SiteSectionsConfig } from '../types';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';
import { SafeImage } from './SafeImage';

interface ProductsSectionProps {
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
  onOpenRFQForProduct: (productName: string) => void;
  activeCategoryFilter: string;
  setActiveCategoryFilter: (category: string) => void;
  sectionData?: SiteSectionsConfig['products'];
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  onSelectProduct,
  onOpenRFQForProduct,
  activeCategoryFilter,
  setActiveCategoryFilter,
  sectionData
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const cfg = sectionData || INITIAL_SITE_SECTIONS.products;

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'ores', label: 'Ores & Metallurgical' },
    { id: 'minerals', label: 'Industrial Minerals' },
    { id: 'scrap', label: 'Mill Scale & Scrap' },
    { id: 'allied', label: 'Biomass & Allied Supplies' }
  ];

  const enabledProducts = products.filter(item => item.isEnabled !== false);

  const filteredProducts = enabledProducts.filter(item => {
    const matchesCategory = activeCategoryFilter === 'all' || item.category === activeCategoryFilter;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.suppliedItems.some(sub => sub.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.specs.some(
        s =>
          s.parameter.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.requirement.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="products" className="py-16 sm:py-24 bg-[#FAF8F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center gap-1.5">
              <span>{cfg.eyebrow}</span>
              <span className="w-6 h-0.5 bg-[#C18A3D] rounded-full" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
              {cfg.heading}
            </h2>
            <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-1 max-w-2xl">
              {cfg.subtitle}
            </p>
          </div>

          <button
            onClick={() => {
              setActiveCategoryFilter('all');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#314832] hover:text-[#5D3D30] transition-colors shrink-0 group cursor-pointer"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-[#955D3F] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-[#E4DACB]">
          {/* Interactive Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategoryFilter === cat.id
                    ? 'bg-[#314832] text-white shadow-xs'
                    : 'bg-[#F3EDE4] text-[#5D3D30] hover:bg-[#EAE0D2] hover:text-[#3A2B25]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#955D3F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search mineral, Fe %, SiO₂..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#DFD2C0] rounded-lg pl-10 pr-4 py-2 text-xs font-medium text-[#3A2B25] placeholder:text-[#5D3D30]/50 focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:border-[#C18A3D] transition-all"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-[#E4DACB] hover:border-[#C18A3D] shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Realistic Product Photography Container */}
              <div
                onClick={() => onSelectProduct(product)}
                className="relative aspect-4/3 overflow-hidden bg-[#3A2B25] cursor-pointer"
              >
                <SafeImage
                  src={product.image}
                  alt={product.name}
                  fallbackTitle={product.name}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    product.id === 'fmcg-others' ? 'object-right' : 'object-center'
                  }`}
                />

                {/* Subtle Bottom Scrim for Legible Caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3A2B25]/85 via-[#3A2B25]/20 to-transparent" />

                {/* Clean Unboxed Overlay Metadata at Bottom of Photo */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-white">
                  <span className="text-[#E0B46A] tracking-wide">
                    {product.badge || 'Industrial Supply'}
                  </span>
                  {product.standardOrigin && (
                    <span className="text-[#F3EDE4]/90 truncate max-w-[60%] text-right">
                      {product.standardOrigin.split(',')[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* Product Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3
                    onClick={() => onSelectProduct(product)}
                    className="text-xl font-bold text-[#3A2B25] group-hover:text-[#314832] transition-colors leading-snug cursor-pointer"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#5D3D30]/75 font-medium mt-1 line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>

                  {/* Highlighted key specifications preview */}
                  <div className="mt-4 pt-3 border-t border-[#E4DACB]/70 space-y-1.5">
                    {product.specs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="flex items-center justify-between text-xs gap-2">
                        <span className="text-[#5D3D30]/70 font-medium shrink-0">{spec.parameter}:</span>
                        <span className="font-bold text-[#3A2B25] font-mono tabular-nums text-[11px] text-right truncate max-w-[190px]">
                          {spec.requirement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action links */}
                <div className="pt-3 border-t border-[#E4DACB]/70 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#314832] hover:text-[#5D3D30] transition-colors group/link cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#955D3F] group-hover/link:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onOpenRFQForProduct(product.name)}
                    className="text-xs font-semibold text-[#5D3D30] hover:text-white bg-[#F3EDE4] hover:bg-[#314832] border border-[#E4DACB] hover:border-[#314832] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    Request Quote
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* If no search results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16 bg-[#F3EDE4]/60 rounded-2xl border border-dashed border-[#DFD2C0]">
            <p className="text-[#5D3D30] text-sm">No mineral products found matching "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategoryFilter('all');
              }}
              className="mt-3 text-xs font-bold text-[#955D3F] hover:text-[#3A2B25] underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
