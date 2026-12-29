import React, { useState, useEffect } from 'react';
import {
  Upload,
  Sparkles,
  Link as LinkIcon,
  Code2,
  RotateCcw,
  Save,
  Check,
  AlertCircle,
  Trash2
} from 'lucide-react';
import { LogoConfig } from '../../types';
import { RichmountLogo, OFFICIAL_LOGO_URL } from '../RichmountLogo';
import { uploadMediaFile } from '../../services/api';
import {
  optimizeImageForUpload,
  readFileAsDataUrl,
  formatFileSize
} from '../../utils/imageOptimizer';

interface LogoStudioProps {
  currentLogo?: LogoConfig;
  onSaveLogo: (logo: LogoConfig) => void;
  onNotify: (msg: string) => void;
}

const DEFAULT_LOGO: LogoConfig = {
  sourceType: 'upload',
  presetId: 'mountain',
  imageUrl: OFFICIAL_LOGO_URL,
  darkImageUrl: OFFICIAL_LOGO_URL,
  height: 48,
  brandName: 'RICH-MOUNT',
  brandSubline: 'METALLIC & ALLIED EXPORTERS',
  showText: true
};

const PRESET_OPTIONS: { id: 'mountain' | 'shield' | 'monogram'; title: string; subtitle: string }[] = [
  { id: 'mountain', title: 'Mountain Crest', subtitle: 'Official Rich-Mount mineral emblem' },
  { id: 'shield', title: 'Industrial Shield', subtitle: 'Hexagonal quality & trade badge' },
  { id: 'monogram', title: 'RM Monogram', subtitle: 'Compact bold lettermark icon' }
];

export const LogoStudio: React.FC<LogoStudioProps> = ({
  currentLogo,
  onSaveLogo,
  onNotify
}) => {
  const [draft, setDraft] = useState<LogoConfig>(currentLogo || DEFAULT_LOGO);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [uploadingSlot, setUploadingSlot] = useState<'light' | 'dark' | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    if (currentLogo) {
      setDraft(currentLogo);
    }
  }, [currentLogo]);

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    slot: 'light' | 'dark'
  ) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setErrorMsg(null);

    if (file.size > 12 * 1024 * 1024) {
      setErrorMsg('Please upload a logo file smaller than 12 MB.');
      return;
    }

    setUploadingSlot(slot);
    setUploadProgress(15);

    try {
      const optimized = await optimizeImageForUpload(file, {
        maxDimension: 900,
        quality: 0.9,
        preserveTransparency: true
      });
      setUploadProgress(35);

      const res = await uploadMediaFile(optimized.file, (pct) => {
        setUploadProgress(Math.max(35, pct));
      });

      if (res.success && res.url) {
        setDraft((prev) => ({
          ...prev,
          sourceType: 'upload',
          ...(slot === 'light' ? { imageUrl: res.url } : { darkImageUrl: res.url })
        }));
        onNotify(
          `Uploaded ${slot === 'light' ? 'main' : 'footer'} logo (${formatFileSize(
            optimized.optimizedSize
          )}). Click "Save & Apply Logo" to publish.`
        );
      } else if (res.offline) {
        const dataUrl = await readFileAsDataUrl(optimized.file);
        setDraft((prev) => ({
          ...prev,
          sourceType: 'upload',
          ...(slot === 'light' ? { imageUrl: dataUrl } : { darkImageUrl: dataUrl })
        }));
        setUploadProgress(100);
        onNotify('Logo loaded in preview. Click "Save & Apply Logo" to publish.');
      } else {
        setErrorMsg(res.message || 'Logo upload failed on server. Please try again.');
      }
    } catch {
      setErrorMsg('Could not read that file. Please try PNG, SVG, JPG, WebP, GIF, ICO, or AVIF.');
    } finally {
      setUploadingSlot(null);
      setUploadProgress(0);
    }
  };

  const handleReset = () => {
    setDraft(DEFAULT_LOGO);
    onSaveLogo(DEFAULT_LOGO);
    onNotify('Restored the default Rich-Mount logo.');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveLogo(draft);
    onNotify('Updated your website logo across the navigation bar and footer.');
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 animate-fadeIn max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Logo & Brand Appearance</h2>
          <p className="text-sm text-[#5D3D30]/75 mt-0.5">
            Upload your company logo in any format (PNG, SVG, JPG, WebP, GIF, ICO, AVIF) or pick a built-in emblem.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#5D3D30] bg-white border border-[#DFD2C0] hover:bg-[#FAF8F5] rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#E0B46A]" />
            <span>Save & Apply Logo</span>
          </button>
        </div>
      </div>

      {/* Live Website Header & Footer Preview */}
      <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#3A2B25]">Live Preview on Your Website</h3>
            <p className="text-xs text-[#5D3D30]/75">
              See how your logo looks on both the white navigation bar and dark footer before saving.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#E4DACB] bg-white p-5 flex flex-col justify-between gap-3 min-h-[120px]">
            <span className="text-[11px] font-semibold text-[#5D3D30]/60">
              Top Navigation Bar (Light Background)
            </span>
            <div className="py-2 flex items-center">
              <RichmountLogo config={draft} variant="light" />
            </div>
          </div>

          <div className="rounded-xl border border-[#5D3D30] bg-[#3A2B25] p-5 flex flex-col justify-between gap-3 min-h-[120px]">
            <span className="text-[11px] font-semibold text-[#E0B46A]/85">
              Website Footer (Dark Background)
            </span>
            <div className="py-2 flex items-center">
              <RichmountLogo config={draft} variant="dark" />
            </div>
          </div>
        </div>
      </div>

      {/* Choose Logo Style / Source */}
      <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="text-sm font-bold text-[#3A2B25]">1. Choose Logo Source</h3>
          <p className="text-xs text-[#5D3D30]/75 mt-0.5">
            Upload your own logo file, choose an official emblem, or paste an image link.
          </p>
        </div>

        {/* Friendly Mode Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(
            [
              { id: 'upload', label: 'Upload File', icon: Upload },
              { id: 'preset', label: 'Built-in Emblems', icon: Sparkles },
              { id: 'url', label: 'Image Link', icon: LinkIcon },
              { id: 'svg', label: 'SVG Code', icon: Code2 }
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = draft.sourceType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDraft({ ...draft, sourceType: tab.id })}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#314832] text-white border-[#314832]'
                    : 'bg-[#FAF8F5] text-[#5D3D30] border-[#E4DACB] hover:bg-[#F3EDE4]'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-[#E0B46A]' : 'text-[#955D3F]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Mode 1: Upload Any Format */}
        {draft.sourceType === 'upload' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Primary Logo Upload */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#3A2B25]">
                  Main Logo (Light Header)
                </label>
                {draft.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, imageUrl: undefined })}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                )}
              </div>
              <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#DFD2C0] hover:border-[#C18A3D] rounded-xl p-6 bg-[#FAF8F5] hover:bg-[#F3EDE4]/70 transition-colors cursor-pointer text-center min-h-[150px]">
                <input
                  type="file"
                  accept="image/*,.png,.svg,.jpg,.jpeg,.webp,.gif,.ico,.avif"
                  onChange={(e) => handleFileUpload(e, 'light')}
                  className="sr-only"
                />
                <div className="w-10 h-10 rounded-full bg-white border border-[#E4DACB] flex items-center justify-center text-[#314832]">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#3A2B25]">
                    {uploadingSlot === 'light'
                      ? `Uploading logo... ${uploadProgress}%`
                      : draft.imageUrl
                      ? 'Click to replace main logo'
                      : 'Click to upload main logo'}
                  </span>
                  <span className="block text-[11px] text-[#5D3D30]/75 mt-0.5">
                    PNG, SVG, JPG, WebP, GIF, ICO, or AVIF (auto-optimized, max 12 MB)
                  </span>
                </div>
              </label>
            </div>

            {/* Optional Dark Footer Logo Upload */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-[#3A2B25]">
                  Footer Logo (Optional — White/Light Version)
                </label>
                {draft.darkImageUrl && (
                  <button
                    type="button"
                    onClick={() => setDraft({ ...draft, darkImageUrl: undefined })}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                )}
              </div>
              <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#DFD2C0] hover:border-[#C18A3D] rounded-xl p-6 bg-[#FAF8F5] hover:bg-[#F3EDE4]/70 transition-colors cursor-pointer text-center min-h-[150px]">
                <input
                  type="file"
                  accept="image/*,.png,.svg,.jpg,.jpeg,.webp,.gif,.ico,.avif"
                  onChange={(e) => handleFileUpload(e, 'dark')}
                  className="sr-only"
                />
                <div className="w-10 h-10 rounded-full bg-white border border-[#E4DACB] flex items-center justify-center text-[#5D3D30]">
                  <Upload className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-[#3A2B25]">
                    {uploadingSlot === 'dark'
                      ? `Uploading footer logo... ${uploadProgress}%`
                      : draft.darkImageUrl
                      ? 'Click to replace footer logo'
                      : 'Upload light logo for dark footer'}
                  </span>
                  <span className="block text-[11px] text-[#5D3D30]/75 mt-0.5">
                    Leave empty to reuse your main logo automatically
                  </span>
                </div>
              </label>
            </div>
          </div>
        )}

        {/* Mode 2: Built-in Vector Emblems */}
        {draft.sourceType === 'preset' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {PRESET_OPTIONS.map((preset) => {
              const selected = (draft.presetId || 'mountain') === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setDraft({ ...draft, sourceType: 'preset', presetId: preset.id })}
                  className={`relative p-4 rounded-xl border text-left transition-all cursor-pointer space-y-3 ${
                    selected
                      ? 'border-[#314832] bg-[#F3EDE4] ring-2 ring-[#314832]/20'
                      : 'border-[#E4DACB] bg-white hover:border-[#C18A3D]'
                  }`}
                >
                  {selected && (
                    <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#314832] text-[#E0B46A] flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                  <RichmountLogo
                    config={{ ...draft, sourceType: 'preset', presetId: preset.id, showText: false }}
                    customHeight={46}
                    variant="light"
                  />
                  <div>
                    <div className="text-xs font-bold text-[#3A2B25]">{preset.title}</div>
                    <div className="text-[11px] text-[#5D3D30]/75">{preset.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Mode 3: Direct Image URL */}
        {draft.sourceType === 'url' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Main Logo Image URL
              </label>
              <input
                type="url"
                value={draft.imageUrl || ''}
                onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
                placeholder="https://minerals.richexim.com/uploads/logo.png"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Dark Footer Logo URL (Optional)
              </label>
              <input
                type="url"
                value={draft.darkImageUrl || ''}
                onChange={(e) => setDraft({ ...draft, darkImageUrl: e.target.value })}
                placeholder="https://minerals.richexim.com/uploads/logo-white.png"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        )}

        {/* Mode 4: Raw SVG Code */}
        {draft.sourceType === 'svg' && (
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-[#5D3D30]">
              Paste SVG Code (Optional — for designer-exported vector files)
            </label>
            <textarea
              rows={5}
              value={draft.svgCode || ''}
              onChange={(e) => setDraft({ ...draft, svgCode: e.target.value })}
              placeholder='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">...</svg>'
              className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 font-mono text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
            />
          </div>
        )}
      </div>

      {/* Size & Brand Text Controls */}
      <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
        <div>
          <h3 className="text-sm font-bold text-[#3A2B25]">2. Logo Size & Brand Name</h3>
          <p className="text-xs text-[#5D3D30]/75 mt-0.5">
            Adjust how tall the logo appears and whether your company name shows beside it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#5D3D30]">Logo Height</label>
              <span className="text-xs font-mono tabular-nums font-bold text-[#314832]">
                {draft.height} px
              </span>
            </div>
            <input
              type="range"
              min={28}
              max={72}
              value={draft.height}
              onChange={(e) => setDraft({ ...draft, height: Number(e.target.value) })}
              className="w-full accent-[#314832] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-[#5D3D30]/60 mt-1">
              <span>Compact (28px)</span>
              <span>Standard (48px)</span>
              <span>Large (72px)</span>
            </div>
          </div>

          <div className="flex items-center">
            <label className="flex items-start gap-3 cursor-pointer p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4DACB] w-full">
              <input
                type="checkbox"
                checked={draft.showText}
                onChange={(e) => setDraft({ ...draft, showText: e.target.checked })}
                className="w-4 h-4 accent-[#314832] rounded mt-0.5"
              />
              <div>
                <span className="block text-xs font-bold text-[#3A2B25]">
                  Show company name beside logo
                </span>
                <span className="block text-[11px] text-[#5D3D30]/75 mt-0.5">
                  Turn off if your uploaded logo image already includes your full brand name.
                </span>
              </div>
            </label>
          </div>
        </div>

        {draft.showText && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#E4DACB]">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Main Brand Name
              </label>
              <input
                type="text"
                value={draft.brandName}
                onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
                placeholder="RICH-MOUNT"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-sm font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Tagline / Subtitle
              </label>
              <input
                type="text"
                value={draft.brandSubline}
                onChange={(e) => setDraft({ ...draft, brandSubline: e.target.value })}
                placeholder="METALLIC & ALLIED EXPORTERS"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Bottom Save Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#E0B46A]" />
          <span>Save & Apply Logo to Website</span>
        </button>
      </div>
    </form>
  );
};
