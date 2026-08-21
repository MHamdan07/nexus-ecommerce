import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import Modal from '../../components/common/Modal';
import { Package, Plus, Search, Edit2, Trash2, Check, Sparkles } from 'lucide-react';

export default function AdminProductsPage() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useApp();
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    category: 'watches',
    categoryName: 'Luxury Watches',
    subcategory: 'Automatic Chronographs',
    price: 15000,
    originalPrice: 20000,
    stock: 20,
    gender: 'Unisex',
    shortDesc: '',
    description: '',
    images: ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop']
  });

  const filteredProducts = products.filter(p => {
    if (catFilter !== 'all' && p.category !== catFilter) return false;
    if (search.trim()) {
      return p.name.toLowerCase().includes(search.toLowerCase()) || p.categoryName.toLowerCase().includes(search.toLowerCase());
    }
    return true;
  });

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'watches',
      categoryName: 'Luxury Watches',
      subcategory: 'Automatic Chronographs',
      price: 15000,
      originalPrice: 20000,
      stock: 20,
      gender: 'Unisex',
      shortDesc: '',
      description: '',
      images: ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop']
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (p) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      category: p.category,
      categoryName: p.categoryName,
      subcategory: p.subcategory || '',
      price: p.price,
      originalPrice: p.originalPrice || p.price,
      stock: p.stock,
      gender: p.gender || 'Unisex',
      shortDesc: p.shortDesc || '',
      description: p.description || '',
      images: p.images || []
    });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct(formData);
    }
    setModalOpen(false);
  };

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Product Catalog Management</h2>
          <p className="text-xs text-slate-400">Total {products.length} live SKU listings with real-time warehouse stock tracking</p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-lg shadow-amber-500/20 active:scale-95 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative min-w-[240px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by title or category..."
            className="w-full pl-8 pr-3 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none"
          />
        </div>

        <select
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
        </select>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <th className="pb-3 font-bold">Product</th>
              <th className="pb-3 font-bold">Category</th>
              <th className="pb-3 font-bold">Price (PKR)</th>
              <th className="pb-3 font-bold">Stock</th>
              <th className="pb-3 font-bold">Rating</th>
              <th className="pb-3 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-300">
            {filteredProducts.map(p => (
              <tr key={p.id} className="hover:bg-slate-900/60 transition-colors">
                <td className="py-3.5">
                  <div className="flex items-center gap-3">
                    <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <span className="font-bold text-white block truncate max-w-xs">{p.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{p.id}</span>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 font-semibold text-amber-400">{p.categoryName}</td>
                <td className="py-3.5 font-extrabold text-white">{formatPKR(p.price)}</td>
                <td className="py-3.5">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    p.stock > 10 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    {p.stock} Units
                  </span>
                </td>
                <td className="py-3.5 text-slate-300">&starf; {p.rating} ({p.reviewCount})</td>
                <td className="py-3.5 text-right space-x-1.5">
                  <button
                    onClick={() => handleOpenEdit(p)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                    title="Edit Product"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteProduct(p.id)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400"
                    title="Delete Product"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Product Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingProduct ? `Edit ${editingProduct.name}` : 'Publish New Product'}
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Product Title</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Royal Chronograph"
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Category</label>
              <select
                value={formData.category}
                onChange={(e) => {
                  const cat = categories.find(c => c.slug === e.target.value);
                  setFormData({ ...formData, category: e.target.value, categoryName: cat?.name || 'General' });
                }}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
              >
                {categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Gender / Style</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
              >
                <option value="Unisex">Unisex</option>
                <option value="Gents">Gents</option>
                <option value="Ladies">Ladies</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Sale Price (PKR)</label>
              <input
                type="number"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Original Price</label>
              <input
                type="number"
                value={formData.originalPrice}
                onChange={(e) => setFormData({ ...formData, originalPrice: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Stock Count</label>
              <input
                type="number"
                required
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white font-bold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Product Image URL</label>
            <input
              type="text"
              required
              value={formData.images[0]}
              onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
              placeholder="https://images.unsplash.com/..."
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-300 uppercase text-[10px] mb-1">Short Summary</label>
            <input
              type="text"
              value={formData.shortDesc}
              onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-xl text-slate-400 hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 shadow-md"
            >
              {editingProduct ? 'Save Product Changes' : 'Publish Product'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
