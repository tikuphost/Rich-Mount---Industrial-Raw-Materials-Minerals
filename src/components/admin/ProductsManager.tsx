import React, { useState, useEffect } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  ArrowLeft,
  Save,
  X,
  Star,
  Package,
  MapPin,
  Layers,
  Eye,
  EyeOff
} from 'lucide-react';
import { ProductItem, SpecRow, MediaAsset } from '../../types';
import { SafeImage } from '../SafeImage';
import { MediaPicker } from './MediaPicker';

interface ProductsManagerProps {
  products: ProductItem[];
  onAddProduct: (product: ProductItem) => void;
  onUpdateProduct: (product: ProductItem) => void;
  onDeleteProduct: (id: string) => void;
  onNotify: (msg: string) => void;
  startCreateTrigger?: number;
  mediaAssets?: MediaAsset[];
  onAssetUploaded?: (asset: MediaAsset) => void;
}

const CATEGORY_LABELS: Record<ProductItem['category'], string> = {
  ores: 'Ores & Metallurgical',
  minerals: 'Industrial Minerals',
  scrap: 'Mill Scale & Scrap',
  allied: 'Biomass & Allied'
};

const createEmptyProduct = (): ProductItem => ({
  id: `prod-${Date.now()}`,
  name: '',
  category: 'ores',
  tagline: '',
  image: '/assets/images/hero-iron-ore-quarry.jpg',
  badge: '',
  suppliedItems: [],
  specs: [{ parameter: 'Purity / Grade', requirement: 'As per buyer specification' }],
  applications: [],
  standardOrigin: 'India (Export Grade)',
  minOrder: '1 x 20ft FCL / Bulk Vessel',
  packingOptions: ['Bulk Vessel Cargo', '1 MT Jumbo Bags (FIBC)'],
  isFeatured: false,
  isEnabled: true
});

export const ProductsManager: React.FC<ProductsManagerProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  onNotify,
  startCreateTrigger = 0,
  mediaAssets,
  onAssetUploaded
}) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ProductItem['category']>('all');
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Temporary inputs for easy tag/list builders
  const [newSuppliedItem, setNewSuppliedItem] = useState('');
  const [newApplication, setNewApplication] = useState('');
  const [newPacking, setNewPacking] = useState('');

  useEffect(() => {
    if (startCreateTrigger > 0) {
      setIsNewProduct(true);
      setEditingProduct(createEmptyProduct());
    }
  }, [startCreateTrigger]);

  const filteredProducts = products.filter((p) => {
    const matchesCat = categoryFilter === 'all' || p.category === categoryFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.suppliedItems.some((item) => item.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const openCreate = () => {
    setIsNewProduct(true);
    setEditingProduct(createEmptyProduct());
    setNewSuppliedItem('');
    setNewApplication('');
    setNewPacking('');
  };

  const openEdit = (product: ProductItem) => {
    setIsNewProduct(false);
    setEditingProduct({
      ...product,
      suppliedItems: [...(product.suppliedItems || [])],
      specs: (product.specs || []).map((s) => ({ ...s })),
      applications: [...(product.applications || [])],
      packingOptions: [...(product.packingOptions || [])]
    });
    setNewSuppliedItem('');
    setNewApplication('');
    setNewPacking('');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const cleanName = editingProduct.name.trim();
    if (!cleanName) return;

    const cleanedProduct: ProductItem = {
      ...editingProduct,
      id: isNewProduct
        ? cleanName
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '') +
          '-' +
          String(Date.now()).slice(-4)
        : editingProduct.id,
      name: cleanName,
      tagline: editingProduct.tagline.trim() || 'Export-grade industrial raw material.',
      badge: editingProduct.badge?.trim() || undefined,
      specs: editingProduct.specs.filter((s) => s.parameter.trim() || s.requirement.trim())
    };

    if (isNewProduct) {
      onAddProduct(cleanedProduct);
      onNotify(`Added "${cleanedProduct.name}" to your website catalog.`);
    } else {
      onUpdateProduct(cleanedProduct);
      onNotify(`Saved changes to "${cleanedProduct.name}".`);
    }

    setEditingProduct(null);
    setIsNewProduct(false);
  };

  const updateSpecRow = (index: number, field: keyof SpecRow, value: string) => {
    if (!editingProduct) return;
    const next = [...editingProduct.specs];
    next[index] = { ...next[index], [field]: value };
    setEditingProduct({ ...editingProduct, specs: next });
  };

  const addSpecRow = () => {
    if (!editingProduct) return;
    setEditingProduct({
      ...editingProduct,
      specs: [...editingProduct.specs, { parameter: '', requirement: '' }]
    });
  };

  const removeSpecRow = (index: number) => {
    if (!editingProduct) return;
    setEditingProduct({
      ...editingProduct,
      specs: editingProduct.specs.filter((_, i) => i !== index)
    });
  };

  const addListItem = (
    field: 'suppliedItems' | 'applications' | 'packingOptions',
    rawValue: string,
    clearFn: (val: string) => void
  ) => {
    if (!editingProduct) return;
    const val = rawValue.trim();
    if (!val) return;
    const current = editingProduct[field] || [];
    if (!current.includes(val)) {
      setEditingProduct({
        ...editingProduct,
        [field]: [...current, val]
      });
    }
    clearFn('');
  };

  const removeListItem = (
    field: 'suppliedItems' | 'applications' | 'packingOptions',
    index: number
  ) => {
    if (!editingProduct) return;
    const current = editingProduct[field] || [];
    setEditingProduct({
      ...editingProduct,
      [field]: current.filter((_, i) => i !== index)
    });
  };

  // =====================================================
  // GUIDED PRODUCT EDITOR VIEW
  // =====================================================
  if (editingProduct) {
    return (
      <form onSubmit={handleSave} className="space-y-6 animate-fadeIn max-w-5xl">
        {/* Top Editor Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#E4DACB]">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className="w-9 h-9 rounded-lg border border-[#DFD2C0] bg-white hover:bg-[#FAF8F5] flex items-center justify-center text-[#5D3D30] cursor-pointer shrink-0"
              aria-label="Back to products"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h2 className="text-xl font-bold text-[#3A2B25]">
                {isNewProduct ? 'Add New Product' : `Edit: ${editingProduct.name}`}
              </h2>
              <p className="text-xs text-[#5D3D30]/75">
                Fill in the sections below and click Save to publish changes directly on the website.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className="px-4 py-2 text-xs font-semibold text-[#5D3D30] bg-white border border-[#DFD2C0] hover:bg-[#FAF8F5] rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#E0B46A]" />
              <span>Save Product</span>
            </button>
          </div>
        </div>

        {/* Section 1: Basic Information */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-[#3A2B25]">1. Basic Product Details</h3>
            <p className="text-xs text-[#5D3D30]/75 mt-0.5">
              This is the headline information customers see first on your product cards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={editingProduct.name}
                onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                placeholder="e.g. High-Grade Iron Ore Lumps & Fines"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Category
              </label>
              <select
                value={editingProduct.category}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    category: e.target.value as ProductItem['category']
                  })
                }
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              >
                {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Highlight Label (Optional)
              </label>
              <input
                type="text"
                value={editingProduct.badge || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, badge: e.target.value })}
                placeholder="e.g. Core Export, High Purity, Bulk Ready"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Short Description (1–2 sentences)
              </label>
              <textarea
                rows={2}
                value={editingProduct.tagline}
                onChange={(e) => setEditingProduct({ ...editingProduct, tagline: e.target.value })}
                placeholder="Explain what makes this material suitable for steel plants, foundries, or global buyers..."
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Standard Origin
              </label>
              <input
                type="text"
                value={editingProduct.standardOrigin || ''}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, standardOrigin: e.target.value })
                }
                placeholder="e.g. India (Odisha / Karnataka)"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#5D3D30] mb-1.5">
                Minimum Order Quantity (MOQ)
              </label>
              <input
                type="text"
                value={editingProduct.minOrder || ''}
                onChange={(e) => setEditingProduct({ ...editingProduct, minOrder: e.target.value })}
                placeholder="e.g. 500 MT (Containers) / 10,000 MT (Bulk)"
                className="w-full bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2.5 text-sm text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={editingProduct.isEnabled !== false}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, isEnabled: e.target.checked })
                }
                className="w-4 h-4 accent-[#314832] rounded"
              />
              <span className="text-xs font-semibold text-[#3A2B25]">
                Enabled (visible in Our Products & RFQ dropdown)
              </span>
            </label>

            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={!!editingProduct.isFeatured}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })
                }
                className="w-4 h-4 accent-[#314832] rounded"
              />
              <span className="text-xs font-semibold text-[#3A2B25]">
                Highlight as a featured product
              </span>
            </label>
          </div>
        </div>

        {/* Section 2: Product Photograph */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6">
          <MediaPicker
            label="2. Product Photograph"
            helperText="Pick a realistic photo from your library or upload a picture of your actual stock."
            value={editingProduct.image}
            onChange={(url) => setEditingProduct({ ...editingProduct, image: url })}
            mediaAssets={mediaAssets}
            onAssetUploaded={onAssetUploaded}
          />
        </div>

        {/* Section 3: Technical Specifications Table */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-[#3A2B25]">
                3. Technical Specifications Table
              </h3>
              <p className="text-xs text-[#5D3D30]/75 mt-0.5">
                Add chemical properties, moisture, size, or quality limits shown in the product sheet.
              </p>
            </div>
            <button
              type="button"
              onClick={addSpecRow}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#314832] bg-[#F3EDE4] hover:bg-[#EAE0D2] border border-[#DFD2C0] px-3.5 py-2 rounded-lg cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Spec Row</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {editingProduct.specs.length === 0 ? (
              <div className="text-center py-6 bg-[#FAF8F5] rounded-lg border border-dashed border-[#DFD2C0] text-xs text-[#5D3D30]/75">
                No specifications added yet. Click &ldquo;Add Spec Row&rdquo; above.
              </div>
            ) : (
              editingProduct.specs.map((spec, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
                  <div className="col-span-5 sm:col-span-4">
                    <input
                      type="text"
                      value={spec.parameter}
                      onChange={(e) => updateSpecRow(idx, 'parameter', e.target.value)}
                      placeholder="Parameter (e.g. Fe Content)"
                      className="w-full bg-[#FAF8F5] focus:bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs font-semibold text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div className="col-span-6 sm:col-span-7">
                    <input
                      type="text"
                      value={spec.requirement}
                      onChange={(e) => updateSpecRow(idx, 'requirement', e.target.value)}
                      placeholder="Value / Typical Range (e.g. 58% – 65%)"
                      className="w-full bg-[#FAF8F5] focus:bg-white border border-[#DFD2C0] rounded-lg px-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
                    />
                  </div>
                  <div className="col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeSpecRow(idx)}
                      className="p-2 text-[#5D3D30]/60 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                      aria-label="Remove specification row"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Section 4: Grades, Applications & Packing */}
        <div className="bg-white rounded-xl border border-[#E4DACB] p-5 sm:p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-[#3A2B25]">
              4. Supplied Varieties, Applications & Packing
            </h3>
            <p className="text-xs text-[#5D3D30]/75 mt-0.5">
              Type an item and click Add to include it in the product overview.
            </p>
          </div>

          {/* Supplied Items */}
          <div className="space-y-2.5">
            <label className="block text-xs font-semibold text-[#5D3D30]">
              Grades / Forms We Supply
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newSuppliedItem}
                onChange={(e) => setNewSuppliedItem(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addListItem('suppliedItems', newSuppliedItem, setNewSuppliedItem);
                  }
                }}
                placeholder="e.g. Iron Ore Lumps (10-40mm)"
                className="flex-1 bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
              <button
                type="button"
                onClick={() => addListItem('suppliedItems', newSuppliedItem, setNewSuppliedItem)}
                className="px-4 py-2 bg-[#3A2B25] hover:bg-[#5D3D30] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {editingProduct.suppliedItems.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-[#314832]/10 text-[#314832] border border-[#314832]/25 px-2.5 py-1 rounded-md text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeListItem('suppliedItems', idx)}
                    className="text-[#314832] hover:text-red-600 cursor-pointer"
                    aria-label={`Remove ${item}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Applications */}
          <div className="space-y-2.5 pt-4 border-t border-[#E4DACB]">
            <label className="block text-xs font-semibold text-[#5D3D30]">
              Target Industries & Applications
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newApplication}
                onChange={(e) => setNewApplication(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addListItem('applications', newApplication, setNewApplication);
                  }
                }}
                placeholder="e.g. Integrated Steel Plants"
                className="flex-1 bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
              <button
                type="button"
                onClick={() => addListItem('applications', newApplication, setNewApplication)}
                className="px-4 py-2 bg-[#3A2B25] hover:bg-[#5D3D30] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {editingProduct.applications.map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-[#F3EDE4] text-[#3A2B25] border border-[#DFD2C0] px-2.5 py-1 rounded-md text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeListItem('applications', idx)}
                    className="text-[#5D3D30]/75 hover:text-red-600 cursor-pointer"
                    aria-label={`Remove ${item}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Packing Options */}
          <div className="space-y-2.5 pt-4 border-t border-[#E4DACB]">
            <label className="block text-xs font-semibold text-[#5D3D30]">
              Available Packing & Delivery Formats
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newPacking}
                onChange={(e) => setNewPacking(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addListItem('packingOptions', newPacking, setNewPacking);
                  }
                }}
                placeholder="e.g. 1 MT Jumbo Bags (FIBC)"
                className="flex-1 bg-white border border-[#DFD2C0] rounded-lg px-3.5 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D]"
              />
              <button
                type="button"
                onClick={() => addListItem('packingOptions', newPacking, setNewPacking)}
                className="px-4 py-2 bg-[#3A2B25] hover:bg-[#5D3D30] text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(editingProduct.packingOptions || []).map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 bg-[#F3EDE4] text-[#3A2B25] border border-[#DFD2C0] px-2.5 py-1 rounded-md text-xs font-medium"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => removeListItem('packingOptions', idx)}
                    className="text-[#5D3D30]/75 hover:text-red-600 cursor-pointer"
                    aria-label={`Remove ${item}`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Bottom Save Bar */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => setEditingProduct(null)}
            className="px-4 py-2.5 text-xs font-semibold text-[#5D3D30] bg-white border border-[#DFD2C0] hover:bg-[#FAF8F5] rounded-lg cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-bold text-white bg-[#314832] hover:bg-[#5D3D30] rounded-lg cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#E0B46A]" />
            <span>{isNewProduct ? 'Publish New Product' : 'Save Changes to Website'}</span>
          </button>
        </div>
      </form>
    );
  }

  // =====================================================
  // PRODUCT CATALOG DIRECTORY VIEW
  // =====================================================
  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-[#3A2B25]">Our Products</h2>
          <p className="text-sm text-[#5D3D30]/75 mt-0.5">
            Add, edit, or enable/disable individual products shown in the &ldquo;Our Products&rdquo; section and RFQ form.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#314832] hover:bg-[#5D3D30] text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#E0B46A]" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-[#E4DACB]">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {(['all', 'ores', 'minerals', 'scrap', 'allied'] as const).map((cat) => {
            const count =
              cat === 'all'
                ? products.length
                : products.filter((p) => p.category === cat).length;
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#314832] text-white'
                    : 'text-[#5D3D30] hover:bg-[#F3EDE4] hover:text-[#3A2B25]'
                }`}
              >
                {cat === 'all' ? 'All Products' : CATEGORY_LABELS[cat]}{' '}
                <span className={`font-mono tabular-nums ml-1 ${active ? 'text-[#E0B46A]' : 'text-[#5D3D30]/60'}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-[#955D3F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full bg-[#FAF8F5] border border-[#E4DACB] rounded-lg pl-9 pr-3 py-2 text-xs text-[#3A2B25] focus:outline-hidden focus:ring-2 focus:ring-[#C18A3D] focus:bg-white"
          />
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-xl border border-[#E4DACB] p-12 text-center space-y-2">
          <Package className="w-8 h-8 text-[#DFD2C0] mx-auto" />
          <p className="text-sm font-semibold text-[#5D3D30]">No products found</p>
          <p className="text-xs text-[#5D3D30]/75">
            Try clearing your search or click &ldquo;Add New Product&rdquo; to create one.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredProducts.map((product) => {
            const isProductEnabled = product.isEnabled !== false;
            return (
            <div
              key={product.id}
              className={`bg-white rounded-xl border overflow-hidden flex flex-col justify-between transition-opacity ${
                isProductEnabled ? 'border-[#E4DACB]' : 'border-[#E4DACB]/80 opacity-75'
              }`}
            >
              <div>
                <div className="relative h-40 bg-[#F3EDE4] overflow-hidden border-b border-[#E4DACB]">
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    className={`w-full h-full object-cover ${!isProductEnabled ? 'grayscale' : ''}`}
                  />
                  {product.isFeatured && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 bg-[#3A2B25] text-[#E0B46A] text-[11px] font-semibold px-2 py-0.5 rounded">
                      <Star className="w-3 h-3 fill-[#E0B46A]" />
                      Featured
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const nextEnabled = !isProductEnabled;
                      onUpdateProduct({ ...product, isEnabled: nextEnabled });
                      onNotify(
                        nextEnabled
                          ? `Enabled "${product.name}" on your live website.`
                          : `Hidden "${product.name}" from your live website.`
                      );
                    }}
                    className={`absolute top-2.5 right-2.5 inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-xs cursor-pointer transition-colors ${
                      isProductEnabled
                        ? 'bg-[#314832] hover:bg-[#5D3D30] text-white'
                        : 'bg-[#3A2B25] hover:bg-[#5D3D30] text-[#F3EDE4]'
                    }`}
                    title={isProductEnabled ? 'Click to hide on website' : 'Click to show on website'}
                  >
                    {isProductEnabled ? (
                      <>
                        <Eye className="w-3 h-3 text-[#E0B46A]" />
                        <span>Visible</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3 h-3" />
                        <span>Hidden</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-semibold text-[#955D3F]">
                    {CATEGORY_LABELS[product.category]}
                  </div>
                  <h3 className="text-sm font-bold text-[#3A2B25] leading-snug">{product.name}</h3>
                  <p className="text-xs text-[#5D3D30]/80 line-clamp-2">{product.tagline}</p>

                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#5D3D30]/75">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Layers className="w-3.5 h-3.5 text-[#955D3F]" />
                      {product.specs.length} specs
                    </span>
                    <span className="inline-flex items-center gap-1 truncate max-w-[170px]">
                      <MapPin className="w-3.5 h-3.5 text-[#955D3F] shrink-0" />
                      {product.standardOrigin || 'India'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#FAF8F5] border-t border-[#E4DACB] flex items-center justify-between gap-2">
                {confirmDeleteId === product.id ? (
                  <div className="flex items-center justify-between w-full gap-2 text-xs">
                    <span className="font-semibold text-red-700">Delete product?</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProduct(product.id);
                          setConfirmDeleteId(null);
                          onNotify(`Removed "${product.name}" from the catalog.`);
                        }}
                        className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white font-bold rounded cursor-pointer"
                      >
                        Yes
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2.5 py-1 bg-white border border-[#DFD2C0] text-[#5D3D30] font-semibold rounded cursor-pointer"
                      >
                        No
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => openEdit(product)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#314832] hover:text-[#5D3D30] bg-white border border-[#DFD2C0] hover:border-[#C18A3D] px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Product</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(product.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#5D3D30]/75 hover:text-red-600 hover:bg-red-50 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                      aria-label={`Delete ${product.name}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </>
                )}
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
