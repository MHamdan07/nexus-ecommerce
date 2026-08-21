import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import EmptyState from '../../components/common/EmptyState';
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
  Tag,
  ArrowLeft
} from 'lucide-react';

export default function CartPage() {
  const { cart, updateCartQuantity, removeFromCart, cartSubtotal, cartShippingFee, cartTotal, settings } = useApp();
  const navigate = useNavigate();

  const freeThreshold = settings.general.freeShippingThreshold || 5000;
  const progressPercent = Math.min(100, (cartSubtotal / freeThreshold) * 100);
  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your Shopping Cart is Empty"
          description="You have not added any products to your shopping bag yet. Explore our luxury collections to begin shopping."
          actionLabel="Explore Collections"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            Checkout Preparation
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display mt-1">
            Shopping Cart ({cart.reduce((s, i) => s + i.quantity, 0)} items)
          </h1>
        </div>
        <Link
          to="/shop"
          className="text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Item Table */}
        <div className="lg:col-span-8 space-y-4">
          {/* Free Shipping Bar */}
          <div className="bg-amber-500/10 p-4 rounded-2xl border border-amber-500/20 space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>{remainingForFree > 0 ? `Add ${formatPKR(remainingForFree)} more for FREE Nationwide Shipping` : '🎉 Qualified for FREE Nationwide Shipping!'}</span>
              <span className="text-amber-600 dark:text-amber-400">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>

          {/* Items List */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {cart.map((item) => (
              <div key={item.productId} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-2xl shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-amber-600 dark:text-amber-400">
                    {item.category}
                  </span>
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                    {item.name}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Unit Price: <span className="font-bold text-slate-700 dark:text-slate-300">{formatPKR(item.price)}</span>
                  </div>
                </div>

                {/* Quantity modifier */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 rounded-xl p-1">
                    <button
                      onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                      className="px-2.5 py-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-2 text-xs font-bold text-slate-900 dark:text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                      className="px-2.5 py-1 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <span className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white w-24 text-right">
                    {formatPKR(item.price * item.quantity)}
                  </span>

                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Summary Card */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 sticky top-24">
          <h3 className="text-base font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Order Summary
          </h3>

          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex justify-between">
              <span>Cart Subtotal</span>
              <span className="font-bold text-slate-900 dark:text-white">{formatPKR(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Nationwide Shipping</span>
              <span>{cartShippingFee === 0 ? <span className="text-emerald-500 font-bold">FREE</span> : formatPKR(cartShippingFee)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated Tax (GST)</span>
              <span className="text-slate-400 font-medium">Included</span>
            </div>

            <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white pt-3 border-t border-slate-200 dark:border-slate-800">
              <span>Total Payable</span>
              <span className="text-amber-600 dark:text-amber-400 text-lg">{formatPKR(cartTotal)}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full py-4 px-6 rounded-2xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Safe payment with JazzCash, Easypaisa, IBFT or Cash on Delivery.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
