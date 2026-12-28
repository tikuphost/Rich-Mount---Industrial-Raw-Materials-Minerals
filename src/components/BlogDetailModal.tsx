import React from 'react';
import { X, Clock, Tag, ArrowRight, Printer } from 'lucide-react';
import { BlogPost } from '../types';
import { SafeImage } from './SafeImage';

interface BlogDetailModalProps {
  post: BlogPost | null;
  onClose: () => void;
  onOpenRFQ: () => void;
}

export const BlogDetailModal: React.FC<BlogDetailModalProps> = ({
  post,
  onClose,
  onOpenRFQ
}) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#3A2B25]/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div 
        className="relative bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-[#E4DACB]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="p-4 sm:p-6 border-b border-[#E4DACB] flex items-center justify-between bg-[#FAF8F5]">
          <div className="flex items-center gap-2">
            <span className="bg-[#314832] text-[#E0B46A] text-[11px] font-bold uppercase px-3 py-1 rounded-full">
              {post.category}
            </span>
            <span className="text-xs text-[#5D3D30] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#955D3F]" />
              {post.readTime}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="p-2 text-[#5D3D30] hover:text-[#3A2B25] hover:bg-[#EAE0D2] rounded-full transition-colors cursor-pointer hidden sm:block"
              title="Print Article"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-[#5D3D30] hover:text-[#3A2B25] hover:bg-[#EAE0D2] rounded-full transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Article Content */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
          
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#3A2B25] leading-tight">
            {post.title}
          </h1>

          {/* Author bar */}
          <div className="flex items-center gap-3 py-2 border-y border-[#E4DACB]/70 text-xs text-[#5D3D30]">
            <div className="w-8 h-8 rounded-full bg-[#F3EDE4] text-[#314832] border border-[#DFD2C0] font-bold flex items-center justify-center">
              {post.author.charAt(0)}
            </div>
            <div>
              <span className="font-bold text-[#3A2B25] block">{post.author}</span>
              <span className="text-[11px] text-[#955D3F]">{post.authorRole} • {post.publishedDate}</span>
            </div>
          </div>

          {/* Cover image */}
          <div className="rounded-2xl overflow-hidden aspect-16/9 bg-[#3A2B25] shadow-xs">
            <SafeImage
              src={post.image}
              alt={post.title}
              fallbackTitle={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Body Content with formatted paragraphs and headers */}
          <div className="prose max-w-none text-[#5D3D30] text-sm sm:text-base leading-relaxed space-y-4">
            {post.content.split('\n\n').map((paragraph, i) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={i} className="text-xl font-bold text-[#3A2B25] pt-3 pb-1 border-b border-[#E4DACB]">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('#### ')) {
                return (
                  <h4 key={i} className="text-base font-bold text-[#5D3D30] pt-2">
                    {paragraph.replace('#### ', '')}
                  </h4>
                );
              }
              if (paragraph.startsWith('- ')) {
                return (
                  <ul key={i} className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#5D3D30]">
                    {paragraph.split('\n').map((li, j) => (
                      <li key={j}>{li.replace('- ', '')}</li>
                    ))}
                  </ul>
                );
              }
              if (paragraph.startsWith('1. ') || paragraph.startsWith('2. ') || paragraph.startsWith('3. ')) {
                return (
                  <ol key={i} className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-[#5D3D30]">
                    {paragraph.split('\n').map((li, j) => (
                      <li key={j}>{li.replace(/^\d+\.\s*/, '')}</li>
                    ))}
                  </ol>
                );
              }
              return (
                <p key={i} className="text-[#5D3D30] text-xs sm:text-sm leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-[#E4DACB]/70 flex flex-wrap items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-[#955D3F]" />
            {post.tags.map((tag, i) => (
              <span key={i} className="bg-[#F3EDE4] text-[#5D3D30] text-xs px-2.5 py-1 rounded-lg font-medium">
                #{tag}
              </span>
            ))}
          </div>

        </div>

        {/* Bottom CTA Footer */}
        <div className="p-4 sm:p-6 bg-[#F3EDE4] border-t border-[#DFD2C0] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#3A2B25] font-medium text-center sm:text-left">
            Have questions about the technical specifications discussed in this paper?
          </div>

          <button
            onClick={() => {
              onClose();
              onOpenRFQ();
            }}
            className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-full cursor-pointer transition-all shadow-xs"
          >
            <span>Consult our Metallurgical Desk</span>
            <ArrowRight className="w-4 h-4 text-[#E0B46A]" />
          </button>
        </div>

      </div>
    </div>
  );
};
