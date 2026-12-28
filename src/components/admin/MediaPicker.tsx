import React, { useState, useMemo } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Link as LinkIcon,
  Check,
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { SafeImage } from '../SafeImage';
import { uploadMediaFile } from '../../services/api';
import { MediaAsset } from '../../types';
import {
  optimizeImageForUpload,
  readFileAsDataUrl,
  formatFileSize
} from '../../utils/imageOptimizer';

interface MediaPickerProps {
  value: string;
  onChange: (newUrl: string) => void;
  label?: string;
  helperText?: string;
  mediaAssets?: MediaAsset[];
  onAssetUploaded?: (asset: MediaAsset) => void;
}

export const BUILT_IN_GALLERY = [
  { label: 'Iron Ore Quarry', url: '/assets/images/hero-iron-ore-quarry.jpg' },
  { label: 'Maritime Export Port', url: '/assets/images/hero-maritime-export-port.jpg' },
  { label: 'Steelworks & Smelting', url: '/assets/images/hero-steel-metallurgy.jpg' },
  { label: 'High-Purity Quartz', url: '/assets/images/mineral-high-purity-quartz.jpg' },
  { label: 'Manganese Ore', url: '/assets/images/mineral-manganese-chrome-ore.jpg' },
  { label: 'Chrome Ore Lumps', url: '/assets/images/product-chrome-ore.jpg' },
  { label: 'Steel Mill Scale', url: '/assets/images/industrial-mill-scale-steel.jpg' },
  { label: 'Limestone & Dolomite', url: '/assets/images/product-limestone-dolomite.jpg' },
  { label: 'Natural & FGD Gypsum', url: '/assets/images/product-gypsum-mineral.jpg' },
  { label: 'Biomass Pellets', url: '/assets/images/industrial-biomass-pellets.jpg' },
  { label: 'Metal Scrap Yard', url: '/assets/images/product-metal-scrap-yard.jpg' },
  { label: 'Spices & Agro Export', url: '/assets/images/product-spices-export.jpg' }
];

export const MediaPicker: React.FC<MediaPickerProps> = ({
  value,
  onChange,
  label = 'Photo',
  helperText = 'Choose a ready-made photo from your SQL media library or upload one from your device.',
  mediaAssets,
  onAssetUploaded
}) => {
  const [mode, setMode] = useState<'gallery' | 'upload' | 'url'>('gallery');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStage, setUploadStage] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [urlDraft, setUrlDraft] = useState(value);

  const galleryItems = useMemo(() => {
    const map = new Map<string, { label: string; url: string }>();
    if (Array.isArray(mediaAssets)) {
      mediaAssets.forEach((asset) => {
        if (asset.url && !map.has(asset.url)) {
          map.set(asset.url, { label: asset.title || 'Uploaded Photo', url: asset.url });
        }
      });
    }
    BUILT_IN_GALLERY.forEach((item) => {
      if (!map.has(item.url)) {
        map.set(item.url, item);
      }
    });
    return Array.from(map.values());
  }, [mediaAssets]);

  const processUploadFile = async (rawFile: File) => {
    setErrorMsg(null);
    setSuccessMsg(null);

    if (rawFile.size > 12 * 1024 * 1024) {
      setErrorMsg('Please choose an image smaller than 12 MB.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(12);
    setUploadStage('Optimizing image for fast upload...');

    try {
      const optimized = await optimizeImageForUpload(rawFile, {
        maxDimension: 1800,
        quality: 0.84,
        preserveTransparency: false
      });

      setUploadProgress(30);
      setUploadStage('Uploading to server...');

      const uploadRes = await uploadMediaFile(optimized.file, (pct) => {
        setUploadProgress(Math.max(30, pct));
      });

      const cleanTitle = rawFile.name.replace(/\.[^/.]+$/, '') || 'Uploaded Photo';

      if (uploadRes.success && uploadRes.url) {
        onChange(uploadRes.url);
        onAssetUploaded?.({
          id: `media-${Date.now()}`,
          title: cleanTitle,
          url: uploadRes.url,
          category: 'Uploads'
        });
        const sizeNote = optimized.wasOptimized
          ? `Optimized ${formatFileSize(optimized.originalSize)} → ${formatFileSize(optimized.optimizedSize)}`
          : formatFileSize(optimized.optimizedSize);
        setSuccessMsg(`Image uploaded (${sizeNote}).`);
      } else if (uploadRes.offline) {
        // Local static preview fallback: use the already-compressed image
        const compactDataUrl = await readFileAsDataUrl(optimized.file);
        onChange(compactDataUrl);
        onAssetUploaded?.({
          id: `media-${Date.now()}`,
          title: cleanTitle,
          url: compactDataUrl,
          category: 'Uploads'
        });
        setUploadProgress(100);
        const sizeNote = optimized.wasOptimized
          ? `Optimized ${formatFileSize(optimized.originalSize)} → ${formatFileSize(optimized.optimizedSize)}`
          : formatFileSize(optimized.optimizedSize);
        setSuccessMsg(`Image ready in preview (${sizeNote}).`);
      } else {
        setErrorMsg(uploadRes.message || 'Image upload failed on server. Please try again.');
      }
    } catch {
      setErrorMsg('Could not process that image file. Please try PNG, JPG, WebP, or SVG.');
    } finally {
      setIsUploading(false);
      setUploadStage('');
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await processUploadFile(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processUploadFile(file);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <label className="block text-sm font-semibold text-[#3A2B25]">{label}</label>
          <p className="text-xs text-[#5D3D30]/75 mt-0.5">{helperText}</p>
        </div>

        <div className="inline-flex items-center p-1 bg-[#F3EDE4] rounded-lg border border-[#E4DACB] self-start">
          <button
            type="button"
            onClick={() => setMode('gallery')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'gallery' ? 'bg-white text-[#314832] shadow-2xs' : 'text-[#5D3D30] hover:text-[#3A2B25]'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Photo Library</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'upload' ? 'bg-white text-[#314832] shadow-2xs' : 'text-[#5D3D30] hover:text-[#3A2B25]'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setUrlDraft(value);
              setMode('url');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'url' ? 'bg-white text-[#314832] shadow-2xs' : 'text-[#5D3D30] hover:text-[#3A2B25]'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Web Link</span>
          </button>
        </div>
      </div>

      {/* Live Selected Image Preview + Active Picker */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        <div className="md:col-span-4">
          <div className="rounded-xl overflow-hidden border border-[#E4DACB] bg-[#F3EDE4] aspect-4/3">
            <SafeImage
              src={value}
              alt="Selected preview"
              fallbackTitle="No image selected"
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          <p className="text-[11px] text-[#5D3D30]/75 mt-1.5">Current photo shown on website</p>
        </div>

        <div className="md:col-span-8">
          {mode === 'gallery' && (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-52 overflow-y-auto p-1">
              {galleryItems.map((item) => {
                const isSelected = value === item.url;
                return (
                  <button
                    key={item.url}
                    type="button"
                    onClick={() => onChange(item.url)}
                    className={`group relative rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#314832] ring-2 ring-[#C18A3D]/50'
                        : 'border-[#E4DACB] hover:border-[#C18A3D]'
                    }`}
                  >
                    <div className="aspect-4/3 bg-[#F3EDE4] overflow-hidden">
                      <SafeImage
                        src={item.url}
                        alt={item.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="px-1.5 py-1 bg-white text-[10px] font-semibold text-[#3A2B25] truncate">
                      {item.label}
                    </div>
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#314832] text-[#E0B46A] flex items-center justify-center shadow-xs">
                        <Check className="w-3 h-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {mode === 'upload' && (
            <div className="space-y-2.5">
              {errorMsg && (
                <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
              {successMsg && !errorMsg && (
                <div className="p-2.5 bg-[#F3EDE4] border border-[#314832]/30 text-[#314832] rounded-lg text-xs flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#314832]" />
                  <span>{successMsg}</span>
                </div>
              )}

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative flex flex-col items-center justify-center gap-2 border-2 border-dashed rounded-xl p-6 transition-colors cursor-pointer text-center ${
                  isDragging
                    ? 'border-[#314832] bg-[#F3EDE4]'
                    : 'border-[#DFD2C0] hover:border-[#C18A3D] bg-[#FAF8F5] hover:bg-[#F3EDE4]/70'
                }`}
              >
                <input
                  type="file"
                  accept="image/*,.png,.jpg,.jpeg,.webp,.svg,.gif,.avif"
                  onChange={handleFileSelect}
                  disabled={isUploading}
                  className="sr-only"
                />
                <div className="w-10 h-10 rounded-full bg-white border border-[#E4DACB] flex items-center justify-center text-[#314832]">
                  {isUploading ? (
                    <Loader2 className="w-5 h-5 animate-spin text-[#314832]" />
                  ) : (
                    <Upload className="w-5 h-5" />
                  )}
                </div>
                <div className="w-full max-w-xs">
                  <span className="block text-sm font-semibold text-[#3A2B25]">
                    {isUploading
                      ? uploadStage || 'Uploading photo...'
                      : 'Click or drag a photo here to upload'}
                  </span>
                  <span className="block text-xs text-[#5D3D30]/75 mt-0.5">
                    Auto-optimized for fast loading · JPG, PNG, WebP, SVG (up to 12 MB)
                  </span>

                  {isUploading && (
                    <div className="mt-3 space-y-1">
                      <div className="h-1.5 w-full bg-[#E4DACB] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#314832] transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <span className="block text-[11px] font-mono tabular-nums text-[#314832] font-semibold">
                        {uploadProgress}%
                      </span>
                    </div>
                  )}
                </div>
              </label>
            </div>
          )}

          {mode === 'url' && (
            <div className="space-y-2.5 bg-[#FAF8F5] p-4 rounded-xl border border-[#E4DACB]">
              <label className="block text-xs font-semibold text-[#5D3D30]">
                Paste Direct Image Address
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={urlDraft}
                  onChange={(e) => setUrlDraft(e.target.value)}
                  placeholder="https://minerals.richexim.com/uploads/photo.jpg"
                  className="flex-1 bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (urlDraft.trim()) onChange(urlDraft.trim());
                  }}
                  className="px-4 py-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-semibold rounded-lg cursor-pointer whitespace-nowrap"
                >
                  Use Photo
                </button>
              </div>
              <p className="text-[11px] text-[#5D3D30]/75">
                Tip: For fastest loading, pick from the Photo Library or upload directly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
