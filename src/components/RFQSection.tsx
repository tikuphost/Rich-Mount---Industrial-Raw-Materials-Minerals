import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { RFQEnquiry, ProductItem, CompanyInfo, SiteSectionsConfig } from '../types';
import { COMPANY_INFO } from '../data/initialData';
import { INITIAL_SITE_SECTIONS } from '../data/siteSectionsData';

interface RFQSectionProps {
  products: ProductItem[];
  prefilledProduct?: string;
  onEnquirySubmitted: (enquiry: RFQEnquiry) => void;
  companyInfo?: CompanyInfo;
  sectionData?: SiteSectionsConfig['rfq'];
}

export const RFQSection: React.FC<RFQSectionProps> = ({
  products,
  prefilledProduct,
  onEnquirySubmitted,
  companyInfo,
  sectionData
}) => {
  const info = companyInfo || COMPANY_INFO;
  const cfg = sectionData || INITIAL_SITE_SECTIONS.rfq;
  const whatsappDigits = info.whatsApp.replace(/[^0-9]/g, '') || '918105233700';
  const enabledProducts = products.filter(p => p.isEnabled !== false);
  const defaultProduct = prefilledProduct || enabledProducts[0]?.name || 'Iron Ore & Its Products';

  const [formData, setFormData] = useState({
    product: defaultProduct,
    requiredGrade: '',
    chemicalSpec: '',
    size: 'Lump (10 - 30 mm)',
    quantity: '5,000 MT',
    monthlyRequirement: 'Spot Cargo Trial',
    destinationPort: 'Jebel Ali Port, UAE',
    shipmentTerms: 'CIF' as 'FOB' | 'CFR' | 'CIF',
    packingRequirement: 'Loose Bulk in Vessel holds',
    inspectionRequirement: 'SGS Inspection at Loading Port',
    paymentTerms: '100% Irrevocable LC at sight',
    buyerName: '',
    companyName: '',
    email: '',
    phone: '',
    notes: ''
  });

  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setFormData(prev => ({ ...prev, product: prefilledProduct }));
    }
  }, [prefilledProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const newEnquiry: RFQEnquiry = {
      id: `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      product: formData.product,
      requiredGrade: formData.requiredGrade || 'Standard Export Grade',
      chemicalSpec: formData.chemicalSpec || 'As per technical datasheet',
      size: formData.size,
      quantity: formData.quantity,
      monthlyRequirement: formData.monthlyRequirement,
      destinationPort: formData.destinationPort,
      shipmentTerms: formData.shipmentTerms,
      packingRequirement: formData.packingRequirement,
      inspectionRequirement: formData.inspectionRequirement,
      paymentTerms: formData.paymentTerms,
      buyerName: formData.buyerName || 'Valued Industrial Buyer',
      companyName: formData.companyName || 'Industrial Consumer Corp',
      email: formData.email,
      phone: formData.phone,
      notes: formData.notes,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'New'
    };

    setTimeout(() => {
      onEnquirySubmitted(newEnquiry);
      setSubmittedId(newEnquiry.id);
      setSubmitting(false);
    }, 600);
  };

  return (
    <section id="rfq" className="py-16 sm:py-24 bg-gradient-to-b from-[#FAF8F5] to-[#F3EDE4] relative border-t border-[#E4DACB]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#955D3F] mb-2 flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#C18A3D] animate-pulse" />
            <span>{cfg.eyebrow}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A2B25] tracking-tight">
            {cfg.heading}
          </h2>
          <p className="text-[#5D3D30]/80 text-sm sm:text-base mt-2">
            {cfg.subtitle}
          </p>
        </div>

        {submittedId ? (
          <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-[#DFD2C0] shadow-xl text-center space-y-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-[#F3EDE4] text-[#314832] flex items-center justify-center mx-auto border border-[#DFD2C0]">
              <CheckCircle2 className="w-10 h-10 text-[#314832]" />
            </div>

            <h3 className="text-2xl font-extrabold text-[#3A2B25]">
              Enquiry Submitted Successfully
            </h3>

            <div className="bg-[#FAF8F5] py-3 px-6 rounded-2xl inline-block border border-[#DFD2C0]">
              <span className="text-xs text-[#955D3F] block uppercase font-bold">Your Reference Number</span>
              <span className="text-lg font-mono font-bold text-[#3A2B25]">{submittedId}</span>
            </div>

            <p className="text-[#5D3D30]/80 text-sm max-w-lg mx-auto leading-relaxed">
              Thank you for your interest in <strong className="text-[#3A2B25]">{formData.product}</strong>. A copy of your specifications has been dispatched to our international sales team and recorded in our live inquiry dashboard.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setSubmittedId(null)}
                className="bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-6 py-3 rounded-full cursor-pointer transition-all"
              >
                Submit Another Specification
              </button>

              <a
                href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Hello Rich-Mount, I just submitted RFQ ${submittedId} for ${formData.product} (${formData.quantity}). Please follow up.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#F3EDE4] hover:bg-[#EAE0D2] text-[#3A2B25] border border-[#DFD2C0] text-xs font-bold px-6 py-3 rounded-full transition-all"
              >
                Fast-Track via WhatsApp ({info.whatsApp})
              </a>
            </div>
          </div>
        ) : (
          <form 
            onSubmit={handleSubmit}
            className="max-w-5xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-[#E4DACB] shadow-xl space-y-8"
          >
            {/* Step 1: Material & Technical Specs */}
            <div>
              <div className="flex items-center gap-2 pb-3 border-b border-[#E4DACB]/70 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#3A2B25] text-[#E0B46A] font-bold text-xs flex items-center justify-center">
                  1
                </span>
                <h3 className="text-base font-bold text-[#3A2B25]">
                  Material & Technical Specifications
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Product */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Product *
                  </label>
                  <select
                    value={formData.product}
                    onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  >
                    {enabledProducts.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Required Grade */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Required Grade
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Fe 64.5% / SiO2 99.5% / Mn 44%"
                    value={formData.requiredGrade}
                    onChange={(e) => setFormData({ ...formData, requiredGrade: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  />
                </div>

                {/* Physical Size */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Physical Size / Sieve
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Lumps 10-30mm / Fines -10mm / 200 Mesh"
                    value={formData.size}
                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  />
                </div>

                {/* Chemical Specification Details */}
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Chemical Thresholds & Rejection Limits
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Fe: 64% basis, SiO2: max 3.0%, Al2O3: max 2.5%, P: max 0.06%, Moisture: max 7%"
                    value={formData.chemicalSpec}
                    onChange={(e) => setFormData({ ...formData, chemicalSpec: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Commercial & Shipping Logistics */}
            <div>
              <div className="flex items-center gap-2 pb-3 border-b border-[#E4DACB]/70 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#3A2B25] text-[#E0B46A] font-bold text-xs flex items-center justify-center">
                  2
                </span>
                <h3 className="text-base font-bold text-[#3A2B25]">
                  Commercial & Shipping Logistics
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {/* Quantity */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Quantity (Metric Tons) *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 5,000 MT / 55,000 MT"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  />
                </div>

                {/* Monthly Requirement */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Supply Program
                  </label>
                  <select
                    value={formData.monthlyRequirement}
                    onChange={(e) => setFormData({ ...formData, monthlyRequirement: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  >
                    <option value="Spot Cargo Trial">Spot Cargo Trial</option>
                    <option value="Monthly Contract (3 - 6 Months)">Monthly Contract (3 - 6 Months)</option>
                    <option value="Annual Supply Contract (12 Months)">Annual Supply Contract (12 Months)</option>
                  </select>
                </div>

                {/* Destination Port */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Destination Port *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Jebel Ali, Qingdao, Chittagong, Rotterdam"
                    value={formData.destinationPort}
                    onChange={(e) => setFormData({ ...formData, destinationPort: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  />
                </div>

                {/* Shipment Terms */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Shipment Terms (Incoterms)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['FOB', 'CFR', 'CIF'] as const).map((term) => (
                      <button
                        type="button"
                        key={term}
                        onClick={() => setFormData({ ...formData, shipmentTerms: term })}
                        className={`py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                          formData.shipmentTerms === term
                            ? 'bg-[#314832] text-white border-[#314832]'
                            : 'bg-[#FAF8F5] text-[#5D3D30] border-[#DFD2C0] hover:bg-[#F3EDE4]'
                        }`}
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Packing */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Packing Requirement
                  </label>
                  <select
                    value={formData.packingRequirement}
                    onChange={(e) => setFormData({ ...formData, packingRequirement: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  >
                    <option value="Loose Bulk in Vessel holds">Loose Bulk in Vessel holds</option>
                    <option value="1.0 - 1.4 MT Jumbo Bags">1.0 - 1.4 MT Jumbo Bags</option>
                    <option value="50 kg HDPE Bags">50 kg HDPE Bags</option>
                    <option value="20ft Containerized with Liner">20ft Containerized with Liner</option>
                    <option value="Buyer Custom Packing">Buyer Custom Packing</option>
                  </select>
                </div>

                {/* Inspection */}
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Inspection Requirement
                  </label>
                  <select
                    value={formData.inspectionRequirement}
                    onChange={(e) => setFormData({ ...formData, inspectionRequirement: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  >
                    <option value="SGS Inspection at Loading Port">SGS Inspection at Loading Port</option>
                    <option value="Intertek Inspection">Intertek Inspection</option>
                    <option value="Bureau Veritas Inspection">Bureau Veritas Inspection</option>
                    <option value="Mine Laboratory COA Only">Mine Laboratory COA Only</option>
                    <option value="Buyer Representative Joint Inspection">Buyer Representative Joint Inspection</option>
                  </select>
                </div>

                {/* Payment Terms */}
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Proposed Payment Terms
                  </label>
                  <select
                    value={formData.paymentTerms}
                    onChange={(e) => setFormData({ ...formData, paymentTerms: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  >
                    <option value="100% Irrevocable LC at sight from Top 25 Prime Bank">100% Irrevocable LC at sight from Top 25 Prime Bank</option>
                    <option value="30% Advance TT, 70% against B/L and Inspection copy">30% Advance TT, 70% against B/L and Inspection copy</option>
                    <option value="Usance LC (60 / 90 Days)">Usance LC (60 / 90 Days)</option>
                    <option value="CAD (Cash Against Documents) via Bank">CAD (Cash Against Documents) via Bank</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Buyer Details */}
            <div>
              <div className="flex items-center gap-2 pb-3 border-b border-[#E4DACB]/70 mb-5">
                <span className="w-6 h-6 rounded-full bg-[#3A2B25] text-[#E0B46A] font-bold text-xs flex items-center justify-center">
                  3
                </span>
                <h3 className="text-base font-bold text-[#3A2B25]">
                  Buyer Information & Notes
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={formData.buyerName}
                    onChange={(e) => setFormData({ ...formData, buyerName: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Company / Steel Plant"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="procurement@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    placeholder="+Country Code & Number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                    required
                  />
                </div>

                <div className="sm:col-span-2 lg:col-span-4">
                  <label className="block text-xs font-bold text-[#5D3D30] uppercase mb-1.5">
                    Additional Instructions / Laycan Timeline
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Specific moisture ceiling, delivery laycan preference, target price expectations, or laboratory sampling requirements..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-[#FAF8F5] border border-[#DFD2C0] rounded-xl p-2.5 text-xs font-medium text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-[#E4DACB]/70 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#5D3D30]/75">
                All inquiries are treated under strict commercial confidentiality and recorded in our live export desk.
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C18A3D] hover:bg-[#955D3F] text-[#241914] hover:text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <span>Processing Specifications...</span>
                ) : (
                  <>
                    <span>Submit Enquiry</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};
