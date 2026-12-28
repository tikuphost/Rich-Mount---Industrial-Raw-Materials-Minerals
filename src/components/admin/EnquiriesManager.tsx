import React, { useState } from 'react';
import {
  Search,
  Download,
  Mail,
  MessageSquare,
  Trash2,
  X,
  Ship,
  Building2,
  FileText,
  CheckCircle2
} from 'lucide-react';
import { RFQEnquiry } from '../../types';

interface EnquiriesManagerProps {
  enquiries: RFQEnquiry[];
  onUpdateStatus: (id: string, status: RFQEnquiry['status']) => void;
  onDelete: (id: string) => void;
  initialSelectedId?: string | null;
  onNotify: (msg: string) => void;
}

const STATUS_OPTIONS: RFQEnquiry['status'][] = [
  'New',
  'Under Review',
  'Commercial Offer Sent',
  'Closed'
];

export const EnquiriesManager: React.FC<EnquiriesManagerProps> = ({
  enquiries,
  onUpdateStatus,
  onDelete,
  initialSelectedId = null,
  onNotify
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedId || enquiries[0]?.id || null
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filtered = enquiries.filter((e) => {
    const matchesStatus = statusFilter === 'All' || e.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      e.id.toLowerCase().includes(q) ||
      e.buyerName.toLowerCase().includes(q) ||
      e.companyName.toLowerCase().includes(q) ||
      e.product.toLowerCase().includes(q) ||
      e.destinationPort.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const selected = enquiries.find((e) => e.id === selectedId) || filtered[0] || null;

  const handleExportCSV = () => {
    const headers = [
      'Reference ID',
      'Date',
      'Product',
      'Grade',
      'Quantity',
      'Destination Port',
      'Incoterms',
      'Buyer Name',
      'Company',
      'Email',
      'Phone',
      'Status'
    ];
    const rows = enquiries.map((e) => [
      e.id,
      e.createdAt,
      `"${e.product}"`,
      `"${e.requiredGrade}"`,
      `"${e.quantity}"`,
      `"${e.destinationPort}"`,
      e.shipmentTerms,
      `"${e.buyerName}"`,
      `"${e.companyName}"`,
      e.email,
      e.phone,
      e.status
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute(
      'download',
      `RichMount_Customer_Enquiries_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onNotify('Downloaded customer enquiries spreadsheet (CSV).');
  };

  const getStatusStyle = (status: RFQEnquiry['status']) => {
    switch (status) {
      case 'New':
        return 'text-[#955D3F] bg-[#C18A3D]/15 border-[#C18A3D]/35';
      case 'Under Review':
        return 'text-[#665D2B] bg-[#665D2B]/12 border-[#665D2B]/30';
      case 'Commercial Offer Sent':
        return 'text-[#314832] bg-[#314832]/10 border-[#314832]/25';
      default:
        return 'text-[#5D3D30]/80 bg-[#F3EDE4] border-[#DFD2C0]';
    }
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Top Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Customer Enquiries & Quote Requests</h2>
          <p className="text-sm text-[#5D3D30]/75 mt-0.5">
            Click any request on the left to inspect full specifications and reply via WhatsApp or email.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F5] text-[#3A2B25] border border-[#DFD2C0] hover:border-[#C18A3D] text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
        >
          <Download className="w-4 h-4 text-[#314832]" />
          <span>Download Excel / CSV</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#E4DACB]">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {['All', ...STATUS_OPTIONS].map((status) => {
            const count =
              status === 'All'
                ? enquiries.length
                : enquiries.filter((e) => e.status === status).length;
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#314832] text-white'
                    : 'text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#3A2B25]'
                }`}
              >
                {status}{' '}
                <span className={`font-mono tabular-nums ml-1 ${active ? 'text-[#E0B46A]' : 'text-[#5D3D30]/60'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#955D3F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search buyer, company, product..."
            className="w-full bg-[#FAF8F5] border border-[#E4DACB] rounded-lg pl-9 pr-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
          />
        </div>
      </div>

      {/* Split Master-Detail Inbox */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-12 text-center space-y-2">
          <FileText className="w-8 h-8 text-[#DFD2C0] mx-auto" />
          <p className="text-sm font-semibold text-[#5D3D30]">No enquiries match your filter</p>
          <p className="text-xs text-[#5D3D30]/75">
            Clear your search or switch to "All" to see every incoming buyer quote request.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setStatusFilter('All');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold text-[#314832] bg-[#F3EDE4] hover:bg-[#EAE0D2] rounded-lg cursor-pointer"
          >
            Show All Enquiries
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left List */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-[#E4DACB] divide-y divide-[#E4DACB] overflow-hidden max-h-[640px] overflow-y-auto">
            {filtered.map((item) => {
              const isSelected = selected?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(item.id);
                    setConfirmDeleteId(null);
                  }}
                  className={`w-full text-left p-4 transition-colors cursor-pointer flex flex-col gap-1.5 ${
                    isSelected ? 'bg-[#F3EDE4]/80' : 'hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono tabular-nums text-xs font-bold text-[#314832]">
                      {item.id}
                    </span>
                    <span className="text-[11px] text-[#5D3D30]/60 font-mono tabular-nums">
                      {item.createdAt.split(' ')[0]}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-[#3A2B25] truncate">{item.product}</div>

                  <div className="text-xs text-[#5D3D30] truncate">
                    {item.buyerName} · {item.companyName}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px]">
                    <span className="text-[#5D3D30]/75 truncate">
                      {item.quantity} · {item.destinationPort}
                    </span>
                    <span
                      className={`font-semibold px-2 py-0.5 rounded border whitespace-nowrap shrink-0 ${getStatusStyle(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Detailed Dossier */}
          {selected && (
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
              {/* Top Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-[#E4DACB]">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5D3D30]/75 font-mono tabular-nums">
                    <span className="font-bold text-[#314832]">{selected.id}</span>
                    <span>·</span>
                    <span>Received {selected.createdAt}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#3A2B25] mt-1">{selected.product}</h3>
                  <p className="text-xs text-[#5D3D30] mt-0.5">
                    {selected.quantity} to {selected.destinationPort} ({selected.shipmentTerms})
                  </p>
                </div>

                {/* Friendly Status Switcher */}
                <div className="flex flex-col gap-1 sm:items-end">
                  <label className="text-[11px] font-semibold text-[#5D3D30]/75">Order Progress</label>
                  <select
                    value={selected.status}
                    onChange={(e) => {
                      onUpdateStatus(selected.id, e.target.value as RFQEnquiry['status']);
                      onNotify(`Updated ${selected.id} status to "${e.target.value}".`);
                    }}
                    className={`text-xs font-bold px-3 py-2 rounded-lg border cursor-pointer focus:outline-hidden ${getStatusStyle(
                      selected.status
                    )}`}
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Quick Reply Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    `Hello ${selected.buyerName}, thank you for contacting Rich-Mount Metallic & Allied Exporters regarding your enquiry ${selected.id} for ${selected.product} (${selected.quantity}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#E0B46A]" />
                  <span>Reply on WhatsApp</span>
                </a>

                <a
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(
                    `Commercial Offer: ${selected.product} (${selected.id}) - Rich-Mount`
                  )}`}
                  className="inline-flex items-center gap-2 bg-white hover:bg-[#FAF8F5] text-[#3A2B25] border border-[#DFD2C0] hover:border-[#C18A3D] text-xs font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#314832]" />
                  <span>Send Email Offer</span>
                </a>

                <div className="ml-auto">
                  {confirmDeleteId === selected.id ? (
                    <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 px-3 py-1.5 rounded-lg text-xs">
                      <span className="font-semibold text-red-700">Delete enquiry?</span>
                      <button
                        type="button"
                        onClick={() => {
                          const idToRemove = selected.id;
                          onDelete(idToRemove);
                          setConfirmDeleteId(null);
                          setSelectedId(null);
                          onNotify(`Removed enquiry ${idToRemove}.`);
                        }}
                        className="font-bold text-white bg-red-600 hover:bg-red-700 px-2.5 py-1 rounded cursor-pointer"
                      >
                        Yes, Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="text-[#5D3D30]/75 hover:text-[#3A2B25] p-1 cursor-pointer"
                        aria-label="Cancel delete"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(selected.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Buyer Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E4DACB] text-xs">
                <div className="space-y-1">
                  <span className="text-[#955D3F] font-semibold flex items-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    Buyer & Organization
                  </span>
                  <div className="text-sm font-bold text-[#3A2B25]">{selected.buyerName}</div>
                  <div className="text-[#5D3D30]">{selected.companyName}</div>
                  <div className="text-[#5D3D30]/80">{selected.email}</div>
                  <div className="text-[#5D3D30]/80 font-mono tabular-nums">{selected.phone}</div>
                </div>

                <div className="space-y-1">
                  <span className="text-[#955D3F] font-semibold flex items-center gap-1.5">
                    <Ship className="w-3.5 h-3.5" />
                    Shipping & Terms
                  </span>
                  <div className="text-[#3A2B25]">
                    <strong>Port:</strong> {selected.destinationPort}
                  </div>
                  <div className="text-[#3A2B25]">
                    <strong>Incoterms:</strong> {selected.shipmentTerms}
                  </div>
                  <div className="text-[#3A2B25]">
                    <strong>Packing:</strong> {selected.packingRequirement || 'Standard'}
                  </div>
                  <div className="text-[#3A2B25]">
                    <strong>Payment:</strong> {selected.paymentTerms || 'As discussed'}
                  </div>
                </div>
              </div>

              {/* Technical Requirements */}
              <div className="space-y-3 pt-2 border-t border-[#E4DACB] text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E4DACB]">
                    <span className="text-[11px] font-semibold text-[#5D3D30]/75 block">
                      Required Grade
                    </span>
                    <span className="font-bold text-[#3A2B25] mt-0.5 block">
                      {selected.requiredGrade || 'Not specified'}
                    </span>
                  </div>
                  <div className="p-3 bg-[#FAF8F5] rounded-lg border border-[#E4DACB]">
                    <span className="text-[11px] font-semibold text-[#5D3D30]/75 block">
                      Particle Size & Inspection
                    </span>
                    <span className="font-bold text-[#3A2B25] mt-0.5 block">
                      {selected.size || 'Standard'} · {selected.inspectionRequirement || 'Standard QC'}
                    </span>
                  </div>
                </div>

                {selected.chemicalSpec && (
                  <div className="p-3.5 bg-[#FAF8F5] rounded-lg border border-[#E4DACB]">
                    <span className="text-[11px] font-semibold text-[#5D3D30]/75 block mb-1">
                      Chemical & Quality Requirements
                    </span>
                    <p className="font-mono text-xs text-[#3A2B25] leading-relaxed">
                      {selected.chemicalSpec}
                    </p>
                  </div>
                )}

                {selected.notes && (
                  <div className="p-3.5 bg-[#F3EDE4] rounded-lg border border-[#DFD2C0]">
                    <span className="text-[11px] font-semibold text-[#314832] flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#314832]" />
                      Buyer Notes
                    </span>
                    <p className="text-[#5D3D30] leading-relaxed">{selected.notes}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
