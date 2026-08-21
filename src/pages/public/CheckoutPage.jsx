import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store/AppContext';
import { formatPKR } from '../../utils/formatters';
import {
  Check,
  CreditCard,
  Truck,
  User,
  ShieldCheck,
  Upload,
  ArrowRight,
  Sparkles,
  Smartphone,
  Landmark,
  Wallet,
  DollarSign,
  PackageCheck
} from 'lucide-react';

export default function CheckoutPage() {
  const { cart, cartSubtotal, cartShippingFee, cartTotal, currentUser, createOrder, settings, addToast } = useApp();
  const navigate = useNavigate();

  // 4-step wizard: 1 = Info, 2 = Delivery, 3 = Payment, 4 = Review
  const [step, setStep] = useState(1);

  // Form states
  const [customerInfo, setCustomerInfo] = useState({
    fullName: currentUser?.name || 'Sara Khan',
    email: currentUser?.email || 'customer@example.com',
    phone: currentUser?.phone || '+92 301 5550192',
    isGuest: !currentUser
  });

  const [deliveryInfo, setDeliveryInfo] = useState({
    address: currentUser?.address || 'House 42, Block G, Model Town',
    city: currentUser?.city || 'Lahore',
    postalCode: '54000',
    notes: 'Please call before delivery.'
  });

  const [paymentMethod, setPaymentMethod] = useState('JazzCash');
  const [transactionId, setTransactionId] = useState('');
  const [accountTitle, setAccountTitle] = useState(currentUser?.name || '');
  const [accountNumber, setAccountNumber] = useState('');
  const [proofImage, setProofImage] = useState('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=800&auto=format&fit=crop');
  const [referralCode, setReferralCode] = useState(currentUser?.referredBy || 'AHM482');

  const isManualPayment = ['JazzCash', 'Easypaisa', 'Bank Transfer', 'Crypto'].includes(paymentMethod);

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      addToast({ title: 'Cart Empty', message: 'Please add products to your cart before checking out.', type: 'error' });
      navigate('/shop');
      return;
    }

    const orderResult = createOrder({
      shippingAddress: {
        fullName: customerInfo.fullName,
        email: customerInfo.email,
        phone: customerInfo.phone,
        address: deliveryInfo.address,
        city: deliveryInfo.city,
        postalCode: deliveryInfo.postalCode,
        notes: deliveryInfo.notes
      },
      paymentMethod,
      paymentProof: isManualPayment ? proofImage : null,
      transactionId: transactionId || `TXN-${Math.floor(100000 + Math.random() * 900000)}`,
      accountTitle: accountTitle || customerInfo.fullName,
      accountNumber: accountNumber || customerInfo.phone,
      appliedReferralCode: referralCode.trim() || 'AHM482'
    });

    addToast({
      title: 'Order Placed Successfully!',
      message: `Your order #${orderResult.id} has been recorded.`,
      type: 'success'
    });

    navigate(`/order-success/${orderResult.id}`);
  };

  const steps = [
    { num: 1, label: 'Customer Info' },
    { num: 2, label: 'Delivery' },
    { num: 3, label: 'Payment' },
    { num: 4, label: 'Review & Place' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Checkout Steps Wizard */}
      <div className="max-w-3xl mx-auto">
        <div className="grid grid-cols-4 gap-2">
          {steps.map((s) => {
            const isCompleted = step > s.num;
            const isCurrent = step === s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => { if (isCompleted) setStep(s.num); }}
                className={`flex flex-col items-center text-center p-2 rounded-2xl transition-all ${
                  isCurrent ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold' :
                  isCompleted ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 opacity-60'
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1 ${
                  isCurrent ? 'bg-amber-500 text-slate-950 shadow-md' :
                  isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                }`}>
                  {isCompleted ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className="text-[11px] truncate max-w-full">{s.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Step Form */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          {/* Step 1: Customer Information */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-amber-500" /> 1. Customer Information
                </h3>
                <span className="text-xs text-slate-400">Checkout as {currentUser ? currentUser.name : 'Guest'}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.fullName}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                    placeholder="e.g. Sara Khan"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                    placeholder="sara@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Phone Number (SMS Tracking)
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    placeholder="+92 301 5550192"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Referral Attribution input */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Referral Code Attribution
                  </span>
                  <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase">Optional / Auto-Filled</span>
                </div>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                  placeholder="e.g. AHM482"
                  className="w-full px-3 py-2 rounded-xl border border-amber-500/30 bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-mono font-bold focus:outline-none"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Purchases support our community network. Commissions are automatically routed to your inviter.
                </p>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-2 shadow-md active:scale-95"
                >
                  <span>Continue to Delivery</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Delivery Address */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Truck className="w-5 h-5 text-amber-500" /> 2. Delivery Address
                </h3>
                <span className="text-xs text-slate-400">Nationwide Express</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Street Address & House / Apt Number
                  </label>
                  <input
                    type="text"
                    required
                    value={deliveryInfo.address}
                    onChange={(e) => setDeliveryInfo({ ...deliveryInfo, address: e.target.value })}
                    placeholder="House # 42, Block G, Model Town"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    City
                  </label>
                  <select
                    value={deliveryInfo.city}
                    onChange={(e) => setDeliveryInfo({ ...deliveryInfo, city: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  >
                    {['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar', 'Quetta', 'Sialkot', 'Gujranwala', 'Skardu'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Postal / Zip Code
                  </label>
                  <input
                    type="text"
                    value={deliveryInfo.postalCode}
                    onChange={(e) => setDeliveryInfo({ ...deliveryInfo, postalCode: e.target.value })}
                    placeholder="54000"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryInfo.notes}
                    onChange={(e) => setDeliveryInfo({ ...deliveryInfo, notes: e.target.value })}
                    placeholder="e.g. Leave with gatekeeper if unavailable"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-2 shadow-md active:scale-95"
                >
                  <span>Proceed to Payment Method</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment Method & Proof Upload */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-amber-500" /> 3. Select Payment Gateway
                </h3>
                <span className="text-xs font-bold text-amber-500">{formatPKR(cartTotal)} Total</span>
              </div>

              {/* Payment Methods Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { id: 'JazzCash', name: 'JazzCash', icon: Smartphone, desc: 'Instant Till / App Transfer' },
                  { id: 'Easypaisa', name: 'Easypaisa', icon: Wallet, desc: 'Mobile Wallet Transfer' },
                  { id: 'Bank Transfer', name: 'Meezan Bank (IBFT)', icon: Landmark, desc: 'Direct Bank Raast / IBFT' },
                  { id: 'Crypto', name: 'USDT (TRC20)', icon: DollarSign, desc: 'Digital Stablecoin Transfer' },
                  { id: 'Cash on Delivery', name: 'Cash on Delivery (COD)', icon: Truck, desc: 'Pay Cash at Doorstep' }
                ].map(m => {
                  const Icon = m.icon;
                  const isSelected = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`flex flex-col items-start p-4 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-amber-500 bg-amber-500/10 shadow-md ring-2 ring-amber-500/20'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 bg-slate-50/50 dark:bg-slate-800/40'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-2">
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-amber-500' : 'text-slate-400'}`} />
                        {isSelected && <Check className="w-4 h-4 text-amber-500" />}
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white block">{m.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{m.desc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Manual Gateway Instructions & Upload Simulation */}
              {isManualPayment && (
                <div className="p-5 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-4">
                  <div className="text-xs space-y-1">
                    <span className="font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                      Transfer Instructions ({paymentMethod})
                    </span>
                    <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono text-xs">
                      {paymentMethod === 'JazzCash' && 'Title: NEXUS COMMERCE | Till ID: 882910 | Mobile: 0300-8899221'}
                      {paymentMethod === 'Easypaisa' && 'Title: NEXUS COMMERCE | Till ID: 772183 | Mobile: 0345-9988112'}
                      {paymentMethod === 'Bank Transfer' && 'Meezan Bank Ltd | Title: NEXUS COMMERCE (PVT) LTD | Account: 0102010992810091'}
                      {paymentMethod === 'Crypto' && 'USDT (TRC-20 Address): TYrN299xLpQ88ZkMa18xV91bKj9v8e7u4w'}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Transaction ID (TxID / Ref #)
                      </label>
                      <input
                        type="text"
                        required
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        placeholder="e.g. JC9928101 or FT20250218"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Sender Account Title / Number
                      </label>
                      <input
                        type="text"
                        value={accountTitle}
                        onChange={(e) => setAccountTitle(e.target.value)}
                        placeholder="e.g. Sara Khan (0301-5550192)"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-900 dark:text-white focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Proof Upload Simulation */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                      Upload Payment Proof Screenshot
                    </label>
                    <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-4 text-center bg-white dark:bg-slate-900 flex flex-col items-center justify-center gap-2">
                      <img
                        src={proofImage}
                        alt="Payment Receipt Mockup"
                        className="w-32 h-20 object-cover rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"
                      />
                      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        <Check className="w-4 h-4" />
                        <span>Screenshot attached (receipt_confirmation.jpg)</span>
                      </div>
                      <span className="text-[10px] text-slate-400">
                        Simulated upload ready. Verification status will be reviewable in Admin.
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'Cash on Delivery' && (
                <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                  <span className="font-bold text-blue-600 dark:text-blue-400 block">Cash on Delivery Confirmation</span>
                  <p>Pay exact cash of {formatPKR(cartTotal)} upon courier arrival at your provided delivery address.</p>
                </div>
              )}

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-amber-600 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-2 shadow-md active:scale-95"
                >
                  <span>Review Order Summary</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Final Review & Confirmation */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <PackageCheck className="w-5 h-5 text-amber-500" /> 4. Review & Confirm Order
                </h3>
                <span className="text-xs text-emerald-500 font-bold">Ready to Dispatch</span>
              </div>

              {/* Recaps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                  <span className="font-bold uppercase tracking-wider text-slate-400 block">Recipient & Phone</span>
                  <div className="font-bold text-slate-900 dark:text-white">{customerInfo.fullName}</div>
                  <div className="text-slate-500">{customerInfo.email}</div>
                  <div className="text-slate-500">{customerInfo.phone}</div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                  <span className="font-bold uppercase tracking-wider text-slate-400 block">Delivery Destination</span>
                  <div className="font-bold text-slate-900 dark:text-white">{deliveryInfo.city}, Pakistan</div>
                  <div className="text-slate-500">{deliveryInfo.address}</div>
                  <div className="text-slate-500">Zip: {deliveryInfo.postalCode}</div>
                </div>
              </div>

              {/* Payment Summary */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 block font-medium">Selected Payment Method</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{paymentMethod}</span>
                  {transactionId && (
                    <span className="text-slate-500 block font-mono mt-0.5">TxID: {transactionId}</span>
                  )}
                </div>
                <div className="text-right">
                  <span className="text-slate-500 block font-medium">Total Amount</span>
                  <span className="text-lg font-extrabold text-amber-600 dark:text-amber-400">{formatPKR(cartTotal)}</span>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-5 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs"
                >
                  &larr; Back to Payment
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm uppercase tracking-wider flex items-center gap-2 shadow-xl shadow-amber-500/20 active:scale-95 transition-all"
                >
                  <span>Place Order Now ({formatPKR(cartTotal)})</span>
                  <Check className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Cart Snapshot */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 sticky top-24">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
            Items in Order ({cart.length})
          </h4>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.productId} className="flex items-center gap-3 text-xs">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <h5 className="font-bold text-slate-900 dark:text-white truncate">{item.name}</h5>
                  <span className="text-slate-400">{item.quantity}x {formatPKR(item.price)}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{formatPKR(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-bold text-slate-900 dark:text-white">{formatPKR(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery:</span>
              <span className="text-emerald-500 font-bold">{cartShippingFee === 0 ? 'FREE' : formatPKR(cartShippingFee)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
              <span>Grand Total:</span>
              <span className="text-amber-600 dark:text-amber-400">{formatPKR(cartTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
