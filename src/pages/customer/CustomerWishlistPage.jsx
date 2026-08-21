import React from 'react';
import { useApp } from '../../store/AppContext';
import ProductCard from '../../components/ecommerce/ProductCard';
import EmptyState from '../../components/common/EmptyState';
import { Heart, ShoppingBag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CustomerWishlistPage() {
  const { wishlist, products, addToCart } = useApp();
  const navigate = useNavigate();

  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">My Wishlist</h2>
          <p className="text-xs text-slate-400">Saved items ready for your next checkout</p>
        </div>
        <span className="text-xs font-bold text-amber-500">
          {wishlistedProducts.length} Items Saved
        </span>
      </div>

      {wishlistedProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="You haven't saved any items yet. Tap the heart icon on any product card to save it here."
          actionLabel="Explore Products"
          onAction={() => navigate('/shop')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishlistedProducts.map(prod => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>
      )}
    </div>
  );
}
