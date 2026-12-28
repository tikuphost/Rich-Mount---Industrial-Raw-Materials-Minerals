import React from 'react';
import { X, Check, ArrowRight, MessageSquare, Shield, Package, Globe, Tag } from 'lucide-react';
import { ProductItem } from '../types';
import { SafeImage } from './SafeImage';

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenRFQForProduct: (productName: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenRFQForProduct
}) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#3A2B25]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-[#E4DACB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="bg-gradient-to-r from-[#3A2B25] via-[#5D3D30] to-[#314832] text-white p-6 sm:p-8 flex items-start justify-between relative">
          <div className="space-y-1 pr-8">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-[#C18A3D] text-[#241914] text-xs font-black uppercase px-2.5 py-0.5 rounded-full">
                {product.badge || 'Verified Supply'}
              </span>
              <span className="text-[#E0B46A] text-xs uppercase tracking-wider font-semibold">
                Category: {product.category.toUpperCase()}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              {product.name}
            </h2>
            <p className="text-[#F3EDE4]/90 text-sm font-medium">
              {product.tagline}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-full p-2 text-[#E0B46A] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 divide-y divide-[#E4DACB]/70">
          
          {/* Top Quick Overview */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 rounded-2xl overflow-hidden shadow-md aspect-4/3 sm:aspect-square bg-[#3A2B25]">
              <SafeImage
                src={product.image}
                alt={product.name}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-8 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#955D3F] flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Products & Grades We Supply
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {product.suppliedItems.map((item, i) => (
                  <span 
                    key={i} 
                    className="inline-flex items-center gap-1 bg-[#F3EDE4] text-[#3A2B25] border border-[#E4DACB] text-xs px-2.5 py-1 rounded-lg font-medium"
                  >
                    <Check className="w-3 h-3 text-[#314832]" />
                    {item}
                  </span>
                ))}
              </div>

              {/* Supply parameters */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3">
                <div className="bg-[#FAF8F5] p-2.5 rounded-xl border border-[#E4DACB]">
                  <span className="text-[10px] text-[#955D3F] block font-bold uppercase">Standard Origin</span>
                  <span className="text-xs font-semibold text-[#3A2B25]">{product.standardOrigin || 'India / Approved Origins'}</span>
                </div>
                <div className="bg-[#FAF8F5] p-2.5 rounded-xl border border-[#E4DACB]">
                  <span className="text-[10px] text-[#955D3F] block font-bold uppercase">Min Order Quantity</span>
                  <span className="text-xs font-semibold text-[#3A2B25]">{product.minOrder || 'Container / Bulk Vessel'}</span>
                </div>
                <div className="bg-[#FAF8F5] p-2.5 rounded-xl border border-[#E4DACB] col-span-2 sm:col-span-1">
                  <span className="text-[10px] text-[#955D3F] block font-bold uppercase">Packing Format</span>
                  <span className="text-xs font-semibold text-[#3A2B25]">
                    {product.packingOptions?.[0] || 'Bulk / Jumbo Bags'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="pt-6 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="text-lg font-bold text-[#3A2B25]">
                  Key Technical Specifications
                </h3>
                <p className="text-xs text-[#5D3D30]/75">
                  Supplied strictly against buyer-approved chemical, physical, and size parameters.
                </p>
              </div>
              <span className="text-xs font-bold text-[#314832] bg-[#F3EDE4] px-2.5 py-1 rounded-full border border-[#DFD2C0]">
                Lab Tested (XRF / Wet Chemical)
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#E4DACB] shadow-2xs">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#314832] text-white uppercase text-[11px] tracking-wider font-semibold">
                  <tr>
                    <th className="py-3 px-4 sm:px-6 w-1/3">Parameter</th>
                    <th className="py-3 px-4 sm:px-6">Buyer Evaluation / Typical Requirement</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DACB]/70 bg-white">
                  {product.specs.map((spec, idx) => (
                    <tr 
                      key={idx} 
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF8F5] hover:bg-[#F3EDE4]/70'}
                    >
                      <td className="py-2.5 px-4 sm:px-6 font-bold text-[#3A2B25] whitespace-nowrap">
                        {spec.parameter}
                      </td>
                      <td className="py-2.5 px-4 sm:px-6 text-[#5D3D30] font-medium">
                        {spec.requirement}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Industrial Applications */}
          <div className="pt-6 space-y-3">
            <h3 className="text-base font-bold text-[#3A2B25]">
              Target Industrial Applications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.applications.map((app, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#5D3D30] bg-[#FAF8F5] p-2.5 rounded-xl border border-[#E4DACB]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C18A3D] shrink-0" />
                  <span>{app}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="bg-[#FAF8F5] border-t border-[#E4DACB] p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#5D3D30]/80 text-center sm:text-left">
            Third-party inspection by <strong className="text-[#3A2B25]">SGS / Intertek / Bureau Veritas</strong> can be arranged upon request.
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://wa.me/918105233700?text=${encodeURIComponent(`Hello Rich-Mount, I would like to request technical specifications and quotation for ${product.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 bg-white hover:bg-[#F3EDE4] text-[#314832] border border-[#314832] font-bold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-[#314832]" />
              <span>WhatsApp Inquiry</span>
            </a>

            <button
              onClick={() => {
                onClose();
                onOpenRFQForProduct(product.name);
              }}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#C18A3D] hover:bg-[#955D3F] text-[#241914] hover:text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <span>Request Technical Offer</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
