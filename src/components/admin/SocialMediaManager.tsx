import React, { useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  ExternalLink,
  Save,
  X,
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MessageSquare,
  Globe,
  Share2
} from 'lucide-react';
import { SocialLinkItem, SocialPlatform, SiteSectionsConfig } from '../../types';

interface SocialMediaManagerProps {
  socialLinks: SocialLinkItem[];
  socialConfig: SiteSectionsConfig['socialMedia'];
  onSaveSocialLink: (link: SocialLinkItem) => void;
  onDeleteSocialLink: (id: string) => void;
  onUpdateSocialConfig: (config: SiteSectionsConfig['socialMedia']) => void;
  onNotify: (msg: string) => void;
}

const PLATFORM_OPTIONS: { value: SocialPlatform; label: string; placeholder: string }[] = [
  { value: 'linkedin', label: 'LinkedIn', placeholder: 'https://www.linkedin.com/company/richexim' },
  { value: 'facebook', label: 'Facebook', placeholder: 'https://www.facebook.com/richexim' },
  { value: 'instagram', label: 'Instagram', placeholder: 'https://www.instagram.com/richexim' },
  { value: 'twitter', label: 'X / Twitter', placeholder: 'https://x.com/richexim' },
  { value: 'youtube', label: 'YouTube', placeholder: 'https://www.youtube.com/@richexim' },
  { value: 'whatsapp', label: 'WhatsApp', placeholder: 'https://wa.me/918105233700' },
  { value: 'website', label: 'Website / Other', placeholder: 'https://richexim.com' }
];

const renderPlatformIcon = (platform: SocialPlatform) => {
  switch (platform) {
    case 'linkedin':
      return <Linkedin className="w-4 h-4" />;
    case 'facebook':
      return <Facebook className="w-4 h-4" />;
    case 'instagram':
      return <Instagram className="w-4 h-4" />;
    case 'twitter':
      return <Twitter className="w-4 h-4" />;
    case 'youtube':
      return <Youtube className="w-4 h-4" />;
    case 'whatsapp':
      return <MessageSquare className="w-4 h-4" />;
    default:
      return <Globe className="w-4 h-4" />;
  }
};

export const SocialMediaManager: React.FC<SocialMediaManagerProps> = ({
  socialLinks,
  socialConfig,
  onSaveSocialLink,
  onDeleteSocialLink,
  onUpdateSocialConfig,
  onNotify
}) => {
  const [editing, setEditing] = useState<SocialLinkItem | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const sortedLinks = [...socialLinks].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

  const openNew = () => {
    setIsNew(true);
    setEditing({
      id: `social-${Date.now()}`,
      platform: 'linkedin',
      label: 'LinkedIn',
      url: 'https://',
      isEnabled: true,
      sortOrder: sortedLinks.length + 1
    });
  };

  const openEdit = (item: SocialLinkItem) => {
    setIsNew(false);
    setEditing({ ...item });
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.url.trim()) return;
    const clean: SocialLinkItem = {
      ...editing,
      label: editing.label.trim() || editing.platform,
      url: editing.url.trim()
    };
    onSaveSocialLink(clean);
    onNotify(
      isNew
        ? `Added "${clean.label}" social link to SQL database.`
        : `Updated "${clean.label}" social link.`
    );
    setEditing(null);
    setIsNew(false);
  };

  const handleToggleItem = (item: SocialLinkItem) => {
    const updated = { ...item, isEnabled: !item.isEnabled };
    onSaveSocialLink(updated);
    onNotify(
      updated.isEnabled
        ? `Enabled ${item.label} icon on the website.`
        : `Disabled ${item.label} icon on the website.`
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Social Media Links</h2>
          <p className="text-sm text-[#5D3D30]/80 mt-0.5">
            Add, edit, or enable/disable individual social media icons displayed in your Footer and Top Bar.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-4 py-2.5 rounded-lg cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#E0B46A]" />
          <span>Add Social Link</span>
        </button>
      </div>

      {/* Global Placement & Visibility Controls */}
      <div className="bg-white rounded-xl border border-[#E4DACB] p-5 space-y-4">
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E4DACB]/70">
          <div className="w-8 h-8 rounded-lg bg-[#F3EDE4] text-[#955D3F] flex items-center justify-center">
            <Share2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#3A2B25]">Where Social Icons Appear</h3>
            <p className="text-xs text-[#5D3D30]/75">
              Turn social media icons on or off globally or choose where they display on your live site.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4DACB] cursor-pointer">
            <div>
              <span className="block text-xs font-bold text-[#3A2B25]">Enable Social Icons</span>
              <span className="block text-[11px] text-[#5D3D30]/75">Master on/off switch</span>
            </div>
            <input
              type="checkbox"
              checked={socialConfig.isEnabled}
              onChange={(e) => {
                onUpdateSocialConfig({ ...socialConfig, isEnabled: e.target.checked });
                onNotify(
                  e.target.checked
                    ? 'Social Media Links enabled on website.'
                    : 'Social Media Links hidden across website.'
                );
              }}
              className="w-4 h-4 accent-[#314832]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4DACB] cursor-pointer">
            <div>
              <span className="block text-xs font-bold text-[#3A2B25]">Show in Footer</span>
              <span className="block text-[11px] text-[#5D3D30]/75">Bottom brand bar</span>
            </div>
            <input
              type="checkbox"
              checked={socialConfig.showInFooter}
              onChange={(e) => {
                onUpdateSocialConfig({ ...socialConfig, showInFooter: e.target.checked });
                onNotify('Updated Footer social icon display.');
              }}
              className="w-4 h-4 accent-[#314832]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#FAF8F5] border border-[#E4DACB] cursor-pointer">
            <div>
              <span className="block text-xs font-bold text-[#3A2B25]">Show in Top Bar</span>
              <span className="block text-[11px] text-[#5D3D30]/75">Header quick contact strip</span>
            </div>
            <input
              type="checkbox"
              checked={socialConfig.showInTopBar}
              onChange={(e) => {
                onUpdateSocialConfig({ ...socialConfig, showInTopBar: e.target.checked });
                onNotify('Updated Top Bar social icon display.');
              }}
              className="w-4 h-4 accent-[#314832]"
            />
          </label>
        </div>
      </div>

      {/* Add / Edit Inline Editor */}
      {editing && (
        <form
          onSubmit={handleSaveForm}
          className="bg-[#F3EDE4]/70 rounded-xl border border-[#C18A3D] p-5 space-y-4 animate-fadeIn"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#3A2B25]">
              {isNew ? 'Add New Social Media Link' : `Edit ${editing.label}`}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-1 text-[#5D3D30] hover:text-[#3A2B25] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Platform</label>
              <select
                value={editing.platform}
                onChange={(e) => {
                  const nextPlat = e.target.value as SocialPlatform;
                  const meta = PLATFORM_OPTIONS.find((p) => p.value === nextPlat);
                  setEditing({
                    ...editing,
                    platform: nextPlat,
                    label: isNew && meta ? meta.label : editing.label
                  });
                }}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              >
                {PLATFORM_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Display Label</label>
              <input
                type="text"
                required
                value={editing.label}
                onChange={(e) => setEditing({ ...editing, label: e.target.value })}
                placeholder="e.g. LinkedIn"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div className="md:col-span-4">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Profile URL *</label>
              <input
                type="url"
                required
                value={editing.url}
                onChange={(e) => setEditing({ ...editing, url: e.target.value })}
                placeholder={
                  PLATFORM_OPTIONS.find((p) => p.value === editing.platform)?.placeholder ||
                  'https://...'
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1">Order</label>
              <input
                type="number"
                min={1}
                value={editing.sortOrder}
                onChange={(e) =>
                  setEditing({ ...editing, sortOrder: Math.max(1, Number(e.target.value) || 1) })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-mono text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <label className="flex items-center gap-2 text-xs font-semibold text-[#3A2B25] cursor-pointer">
              <input
                type="checkbox"
                checked={editing.isEnabled}
                onChange={(e) => setEditing({ ...editing, isEnabled: e.target.checked })}
                className="w-4 h-4 accent-[#314832]"
              />
              <span>Enabled (visible on website)</span>
            </label>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 text-xs font-semibold text-[#5D3D30] bg-white border border-[#DFD2C0] rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5 text-[#E0B46A]" />
                <span>Save Social Link</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* List of Social Links */}
      <div className="bg-white rounded-xl border border-[#E4DACB] divide-y divide-[#E4DACB]/70 overflow-hidden">
        {sortedLinks.length === 0 ? (
          <div className="p-10 text-center text-xs text-[#5D3D30]/75">
            No social media links configured yet. Click &ldquo;Add Social Link&rdquo; above to create one.
          </div>
        ) : (
          sortedLinks.map((item) => (
            <div
              key={item.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F5] transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    item.isEnabled
                      ? 'bg-[#3A2B25] text-[#E0B46A]'
                      : 'bg-[#F3EDE4] text-[#5D3D30]/60'
                  }`}
                >
                  {renderPlatformIcon(item.platform)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#3A2B25]">{item.label}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        item.isEnabled
                          ? 'bg-[#314832]/10 text-[#314832] border-[#314832]/25'
                          : 'bg-[#F3EDE4] text-[#5D3D30]/70 border-[#DFD2C0]'
                      }`}
                    >
                      {item.isEnabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#5D3D30]/75 hover:text-[#955D3F] inline-flex items-center gap-1 truncate max-w-md mt-0.5"
                  >
                    <span className="truncate">{item.url}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                {/* Inline Toggle Switch */}
                <button
                  type="button"
                  onClick={() => handleToggleItem(item)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    item.isEnabled ? 'bg-[#314832]' : 'bg-[#DFD2C0]'
                  }`}
                  aria-label={`Toggle ${item.label}`}
                  title={item.isEnabled ? 'Click to disable icon' : 'Click to enable icon'}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      item.isEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#314832] bg-white border border-[#DFD2C0] hover:border-[#C18A3D] px-3 py-1.5 rounded-lg cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                {confirmDeleteId === item.id ? (
                  <div className="inline-flex items-center gap-1 bg-red-50 border border-red-200 px-2 py-1 rounded-lg text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteSocialLink(item.id);
                        setConfirmDeleteId(null);
                        onNotify(`Removed "${item.label}".`);
                      }}
                      className="px-2 py-0.5 bg-red-600 text-white font-bold rounded cursor-pointer"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="px-2 py-0.5 bg-white border border-[#DFD2C0] text-[#5D3D30] font-semibold rounded cursor-pointer"
                    >
                      No
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.id)}
                    className="p-1.5 text-[#5D3D30]/60 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                    aria-label={`Delete ${item.label}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
