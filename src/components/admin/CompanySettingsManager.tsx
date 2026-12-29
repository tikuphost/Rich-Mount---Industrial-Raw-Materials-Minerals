import React, { useState, useEffect } from 'react';
import { Save, Building2, Phone, MapPin, Clock, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import { CompanyInfo, SiteSectionsConfig, MediaAsset } from '../../types';
import { INITIAL_SITE_SECTIONS } from '../../data/siteSectionsData';
import { MediaPicker } from './MediaPicker';
import { changeAdminPasswordInApi } from '../../services/api';

interface CompanySettingsManagerProps {
  companyInfo: CompanyInfo;
  onUpdateCompanyInfo: (info: CompanyInfo) => void;
  contactSection?: SiteSectionsConfig['contact'];
  onUpdateContactSection?: (data: SiteSectionsConfig['contact']) => void;
  mediaAssets?: MediaAsset[];
  onAssetUploaded?: (asset: MediaAsset) => void;
  onNotify: (msg: string) => void;
}

export const CompanySettingsManager: React.FC<CompanySettingsManagerProps> = ({
  companyInfo,
  onUpdateCompanyInfo,
  contactSection,
  onUpdateContactSection,
  mediaAssets,
  onAssetUploaded,
  onNotify
}) => {
  const [form, setForm] = useState<CompanyInfo>(companyInfo);
  const [contactForm, setContactForm] = useState<SiteSectionsConfig['contact']>(
    contactSection || INITIAL_SITE_SECTIONS.contact
  );

  // Admin password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStatus, setPasswordStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [updatingPassword, setUpdatingPassword] = useState(false);

  useEffect(() => {
    setForm(companyInfo);
  }, [companyInfo]);

  useEffect(() => {
    if (contactSection) setContactForm(contactSection);
  }, [contactSection]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateCompanyInfo(form);
    if (onUpdateContactSection) {
      onUpdateContactSection(contactForm);
    }
    onNotify('Saved Contact & Facilities details to SQL database.');
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus(null);
    if (newPassword.length < 8) {
      setPasswordStatus({ type: 'err', text: 'New password must be at least 8 characters.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordStatus({ type: 'err', text: 'New password and confirmation do not match.' });
      return;
    }
    setUpdatingPassword(true);
    const res = await changeAdminPasswordInApi(currentPassword, newPassword);
    setUpdatingPassword(false);
    if (res.success) {
      setPasswordStatus({ type: 'ok', text: res.message });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onNotify('Admin password updated in SQL.');
    } else {
      setPasswordStatus({ type: 'err', text: res.message });
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-5xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#3A2B25]">Contact &amp; Facilities</h2>
            <p className="text-sm text-[#5D3D30]/75 mt-0.5">
              Update registered company identity, phone numbers, WhatsApp, offices, working hours, and facility photos across the website.
            </p>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-5 py-2.5 rounded-lg cursor-pointer self-start sm:self-auto whitespace-nowrap"
          >
            <Save className="w-4 h-4 text-[#E0B46A]" />
            <span>Save All Changes</span>
          </button>
        </div>

        {/* Section 1: Business Identity */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E4DACB]">
            <div className="w-8 h-8 rounded-lg bg-[#F3EDE4] text-[#314832] flex items-center justify-center">
              <Building2 className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#3A2B25]">Business Identity &amp; Registration</h3>
              <p className="text-xs text-[#5D3D30]/75">Shown in the About Us profile card, Top Bar, and Footer.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Registered Company Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Short Display Name
              </label>
              <input
                type="text"
                value={form.shortName}
                onChange={(e) => setForm({ ...form, shortName: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                GST Number
              </label>
              <input
                type="text"
                value={form.gst}
                onChange={(e) => setForm({ ...form, gst: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm font-mono text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Year Established
              </label>
              <input
                type="text"
                value={form.yearEstablished}
                onChange={(e) => setForm({ ...form, yearEstablished: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm tabular-nums text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Website Domain
              </label>
              <input
                type="text"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
                placeholder="minerals.richexim.com"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Phone, WhatsApp & Email */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E4DACB]">
            <div className="w-8 h-8 rounded-lg bg-[#F3EDE4] text-[#314832] flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#3A2B25]">Phone Numbers &amp; Export Email</h3>
              <p className="text-xs text-[#5D3D30]/75">
                Used for clickable call buttons, WhatsApp links, Chat Widget, and email links across the website.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Official Export Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Customer Care / Sales Phone
              </label>
              <input
                type="text"
                value={form.customerCare}
                onChange={(e) => setForm({ ...form, customerCare: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                WhatsApp Business Number
              </label>
              <input
                type="text"
                value={form.whatsApp}
                onChange={(e) => setForm({ ...form, whatsApp: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Emergency / Logistics Dispatch Phone
              </label>
              <input
                type="text"
                value={form.emergencyContact}
                onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm font-mono tabular-nums text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Offices, Section Copy & Facility Photos */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#E4DACB]">
            <div className="w-8 h-8 rounded-lg bg-[#F3EDE4] text-[#314832] flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#3A2B25]">Contact &amp; Facilities Section Content</h3>
              <p className="text-xs text-[#5D3D30]/75">
                Displayed in the Contact &amp; Facilities section cards and operating hours strip.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Section Eyebrow Label
              </label>
              <input
                type="text"
                value={contactForm.eyebrow}
                onChange={(e) => setContactForm({ ...contactForm, eyebrow: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Section Heading
              </label>
              <input
                type="text"
                value={contactForm.heading}
                onChange={(e) => setContactForm({ ...contactForm, heading: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Section Subtitle
              </label>
              <input
                type="text"
                value={contactForm.subtitle}
                onChange={(e) => setContactForm({ ...contactForm, subtitle: e.target.value })}
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#E4DACB]">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Registered Head Office Address (Kerala)
                </label>
                <textarea
                  rows={3}
                  value={form.registeredOffice.address}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      registeredOffice: { ...form.registeredOffice, address: e.target.value }
                    })
                  }
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Head Office Google Maps Link
                </label>
                <input
                  type="url"
                  value={form.registeredOffice.mapUrl}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      registeredOffice: { ...form.registeredOffice, mapUrl: e.target.value }
                    })
                  }
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Biomass Production Facility Address (Davanagere, Karnataka)
                </label>
                <textarea
                  rows={3}
                  value={form.biomassFacility.address}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      biomassFacility: { ...form.biomassFacility, address: e.target.value }
                    })
                  }
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                  Biomass Facility Google Maps Link
                </label>
                <input
                  type="url"
                  value={form.biomassFacility.mapUrl}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      biomassFacility: { ...form.biomassFacility, mapUrl: e.target.value }
                    })
                  }
                  className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                />
              </div>
            </div>
          </div>

          {/* Second Production Facility (RICHMOUNT KOTTAYAM, Kerala) */}
          {(() => {
            const kerala = {
              ...INITIAL_SITE_SECTIONS.contact.keralaFacility!,
              ...(contactForm.keralaFacility || {})
            };
            const updateKerala = (
              patch: Partial<NonNullable<SiteSectionsConfig['contact']['keralaFacility']>>
            ) =>
              setContactForm({
                ...contactForm,
                keralaFacility: { ...kerala, ...patch }
              });

            return (
              <div className="pt-5 border-t border-[#E4DACB] space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wide text-[#314832]">
                      Second Production Facility — RICHMOUNT KOTTAYAM (Kerala)
                    </h4>
                    <p className="text-[11px] text-[#5D3D30]/75">
                      Displayed as a production facility card in Contact &amp; Facilities with Google Maps directions.
                    </p>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#3A2B25] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={kerala.isEnabled !== false}
                      onChange={(e) => updateKerala({ isEnabled: e.target.checked })}
                      className="w-4 h-4 accent-[#314832]"
                    />
                    <span>Show Facility Card</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Facility Name
                    </label>
                    <input
                      type="text"
                      value={kerala.name}
                      onChange={(e) => updateKerala({ name: e.target.value })}
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Facility Label / Subtitle
                    </label>
                    <input
                      type="text"
                      value={kerala.badge}
                      onChange={(e) => updateKerala({ badge: e.target.value })}
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Unit Heading
                    </label>
                    <input
                      type="text"
                      value={kerala.unitTitle}
                      onChange={(e) => updateKerala({ unitTitle: e.target.value })}
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      GPS Coordinates
                    </label>
                    <input
                      type="text"
                      value={kerala.gpsLabel}
                      onChange={(e) => updateKerala({ gpsLabel: e.target.value })}
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs font-mono text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Kottayam Facility Address
                    </label>
                    <textarea
                      rows={2}
                      value={kerala.address}
                      onChange={(e) => updateKerala({ address: e.target.value })}
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs leading-relaxed text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                      Kottayam Facility Google Maps Link
                    </label>
                    <input
                      type="url"
                      value={kerala.mapUrl}
                      onChange={(e) => updateKerala({ mapUrl: e.target.value })}
                      className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                </div>
              </div>
            );
          })()}

          <div className="space-y-5 pt-4 border-t border-[#E4DACB]">
            <MediaPicker
              label="Registered Head Office Card Photo"
              value={contactForm.headOfficeImage}
              onChange={(url) => setContactForm({ ...contactForm, headOfficeImage: url })}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
            <MediaPicker
              label="Biomass Production Facility Card Photo (Karnataka)"
              value={contactForm.biomassFacilityImage}
              onChange={(url) => setContactForm({ ...contactForm, biomassFacilityImage: url })}
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
            <MediaPicker
              label="RICHMOUNT KOTTAYAM Facility Card Photo (Kerala)"
              value={
                contactForm.keralaFacility?.image ||
                INITIAL_SITE_SECTIONS.contact.keralaFacility!.image
              }
              onChange={(url) =>
                setContactForm({
                  ...contactForm,
                  keralaFacility: {
                    ...INITIAL_SITE_SECTIONS.contact.keralaFacility!,
                    ...(contactForm.keralaFacility || {}),
                    image: url
                  }
                })
              }
              mediaAssets={mediaAssets}
              onAssetUploaded={onAssetUploaded}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E4DACB]">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5D3D30] mb-1.5">
                <Clock className="w-3.5 h-3.5 text-[#955D3F]" />
                <span>Business Working Hours</span>
              </label>
              <input
                type="text"
                value={form.businessHours}
                onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
                placeholder="Monday to Saturday, 8:00 AM – 5:00 PM"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Weekly Holiday
              </label>
              <input
                type="text"
                value={form.weeklyHoliday}
                onChange={(e) => setForm({ ...form, weeklyHoliday: e.target.value })}
                placeholder="Sunday"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-6 py-2.5 rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#E0B46A]" />
            <span>Save Contact &amp; Facilities</span>
          </button>
        </div>
      </form>

      {/* Section 4: Admin Login Security (Change Password in MySQL) */}
      <form
        onSubmit={handlePasswordChange}
        className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E4DACB]">
          <div className="w-8 h-8 rounded-lg bg-[#F3EDE4] text-[#314832] flex items-center justify-center">
            <KeyRound className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#3A2B25]">Admin Login Security</h3>
            <p className="text-xs text-[#5D3D30]/75">
              Change your Hostinger MySQL dashboard password anytime (encrypted with bcrypt).
            </p>
          </div>
        </div>

        {passwordStatus && (
          <div
            className={`p-3 rounded-lg text-xs flex items-center gap-2 border ${
              passwordStatus.type === 'ok'
                ? 'bg-[#314832]/10 border-[#314832]/25 text-[#314832]'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {passwordStatus.type === 'ok' ? (
              <CheckCircle2 className="w-4 h-4 text-[#314832] shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            )}
            <span>{passwordStatus.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
              Current Password
            </label>
            <input
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Current password"
              className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
              New Password (min 8 chars)
            </label>
            <input
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New strong password"
              className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
              Confirm New Password
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter new password"
              className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={updatingPassword}
            className="inline-flex items-center gap-2 bg-[#3A2B25] hover:bg-[#5D3D30] disabled:opacity-50 text-white text-xs font-bold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            <KeyRound className="w-3.5 h-3.5 text-[#E0B46A]" />
            <span>{updatingPassword ? 'Updating...' : 'Update Admin Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
