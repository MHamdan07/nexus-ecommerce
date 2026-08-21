import React, { useState } from 'react';
import { useApp } from '../../store/AppContext';
import { FolderTree, Plus, Edit2, Trash2 } from 'lucide-react';

export default function AdminCategoriesPage() {
  const { categories, products } = useApp();

  return (
    <div className="bg-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6 animate-fade-in text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-white">Categories Manager</h2>
          <p className="text-xs text-slate-400">Configure catalog taxonomy and sub-vertical classifications</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map(cat => {
          const count = products.filter(p => p.category === cat.slug).length;
          return (
            <div key={cat.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex items-start gap-4">
              <img src={cat.image} alt={cat.name} className="w-20 h-20 rounded-2xl object-cover shrink-0" />
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-white">{cat.name}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400">
                    {count} Products
                  </span>
                </div>
                <p className="text-xs text-slate-400">{cat.description}</p>
                {cat.subcategories && (
                  <div className="flex flex-wrap gap-1 pt-2">
                    {cat.subcategories.map(s => (
                      <span key={s} className="px-2 py-0.5 rounded-md bg-slate-800 text-[10px] text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
