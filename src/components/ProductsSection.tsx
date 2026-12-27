import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { ProductItem } from '../types';
import { SafeImage } from './SafeImage';

interface ProductsSectionProps {
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
  onOpenRFQForProduct: (productName: string) => void;
  activeCategoryFilter: string;
  setActiveCategoryFilter: (category: string) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  products,
  onSelectProduct,
  onOpenRFQForProduct,
  activeCategoryFilter,
  setActiveCategoryFilter
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'ores', label: 'Ores & Metallurgical' },
    { id: 'minerals', label: 'Industrial Minerals' },
    { id: 'scrap', label: 'Mill Scale & Scrap' },
    { id: 'allied', label: 'Biomass & Allied Supplies' }
  ];

  const filteredProducts = products.filter(item => {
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
    <section id="products" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-[#15803d] mb-2 flex items-center gap-1.5">
              <span>OUR PRODUCTS</span>
              <span className="w-6 h-0.5 bg-[#84cc16] rounded-full" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#093c23] tracking-tight">
              A Complete Range of Industrial Minerals
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-1 max-w-2xl">
              Sourced according to the technical requirements of the end-use industry against buyer-approved chemical and physical specifications.
            </p>
          </div>

          <button
            onClick={() => {
              setActiveCategoryFilter('all');
              setSearchQuery('');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#093c23] hover:text-[#15803d] transition-colors shrink-0 group cursor-pointer"
          >
            <span>View All Products</span>
            <ArrowRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-100">
          {/* Interactive Category Filter Buttons */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryFilter(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategoryFilter === cat.id
                    ? 'bg-[#093c23] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search mineral, Fe %, SiO₂..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-emerald-600 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl border border-slate-200/90 hover:border-emerald-300 shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Realistic Product Photography Container */}
              <div
                onClick={() => onSelectProduct(product)}
                className="relative aspect-4/3 overflow-hidden bg-[#093c23] cursor-pointer"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#052616]/80 via-[#052616]/15 to-transparent" />

                {/* Clean Unboxed Overlay Metadata at Bottom of Photo */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-white">
                  <span className="text-lime-300 tracking-wide">
                    {product.badge || 'Industrial Supply'}
                  </span>
                  {product.standardOrigin && (
                    <span className="text-emerald-100/90 truncate max-w-[60%] text-right">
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
                    className="text-xl font-bold text-slate-900 group-hover:text-[#093c23] transition-colors leading-snug cursor-pointer"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-500 font-medium mt-1 line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>

                  {/* Highlighted key specifications preview */}
                  <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                    {product.specs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="flex items-center justify-between text-xs gap-2">
                        <span className="text-slate-500 font-medium shrink-0">{spec.parameter}:</span>
                        <span className="font-bold text-slate-800 font-mono tabular-nums text-[11px] text-right truncate max-w-[190px]">
                          {spec.requirement}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action links */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProduct(product)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#093c23] hover:text-[#15803d] transition-colors group/link cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-600 group-hover/link:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onOpenRFQForProduct(product.name)}
                    className="text-xs font-semibold text-emerald-700 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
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
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-slate-500 text-sm">No mineral products found matching "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategoryFilter('all');
              }}
              className="mt-3 text-xs font-bold text-emerald-700 underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
