import React, { createContext, useContext, useState, useEffect } from 'react';
import { initialProducts, initialCategories } from '../data/products';
import { initialUsers } from '../data/users';
import { initialOrders } from '../data/orders';
import { initialPayments } from '../data/payments';
import { initialCommissions } from '../data/commissions';
import { initialWithdrawals } from '../data/withdrawals';
import { initialPartnerInvestments, initialProfitLedger } from '../data/partners';
import { initialNotifications } from '../data/notifications';
import { initialAuditLogs } from '../data/auditLogs';
import { initialSettings } from '../data/settings';
import { initialReferralNetwork } from '../data/referrals';
import { calculateCommission, calculateWithdrawalFee } from '../utils/commissionEngine';

const AppContext = createContext(null);

const STORAGE_PREFIX = 'nexus_platform_';

function loadFromStorage(key, defaultValue) {
  try {
    const saved = localStorage.getItem(STORAGE_PREFIX + key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch (e) {
    console.error(`Error loading ${key} from storage:`, e);
    return defaultValue;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error saving ${key} to storage:`, e);
  }
}

export function AppProvider({ children }) {
  // Theme state
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(STORAGE_PREFIX + 'dark_mode');
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: )').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_PREFIX + 'dark_mode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  // Toasts
  const [toasts, setToasts] = useState([]);
  const addToast = ({ title, message, type = 'success', duration = 4000 }) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };
  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // State slices persisted in LocalStorage
  const [users, setUsers] = useState(() => loadFromStorage('users', initialUsers));
  const [currentUserId, setCurrentUserId] = useState(() => loadFromStorage('current_user_id', 'usr-customer-01'));
  const [products, setProducts] = useState(() => loadFromStorage('products', initialProducts));
  const [categories, setCategories] = useState(() => loadFromStorage('categories', initialCategories));
  const [cart, setCart] = useState(() => loadFromStorage('cart', []));
  const [wishlist, setWishlist] = useState(() => loadFromStorage('wishlist', ['prod-watch-01']));
  const [orders, setOrders] = useState(() => loadFromStorage('orders', initialOrders));
  const [payments, setPayments] = useState(() => loadFromStorage('payments', initialPayments));
  const [commissions, setCommissions] = useState(() => loadFromStorage('commissions', initialCommissions));
  const [withdrawals, setWithdrawals] = useState(() => loadFromStorage('withdrawals', initialWithdrawals));
  const [partnerInvestments, setPartnerInvestments] = useState(() => loadFromStorage('partner_investments', initialPartnerInvestments));
  const [profitLedger, setProfitLedger] = useState(() => loadFromStorage('profit_ledger', initialProfitLedger));
  const [notifications, setNotifications] = useState(() => loadFromStorage('notifications', initialNotifications));
  const [auditLogs, setAuditLogs] = useState(() => loadFromStorage('audit_logs', initialAuditLogs));
  const [settings, setSettings] = useState(() => loadFromStorage('settings', initialSettings));
  const [referralNetwork, setReferralNetwork] = useState(() => loadFromStorage('referral_network', initialReferralNetwork));

  // Sync to local storage
  useEffect(() => saveToStorage('users', users), [users]);
  useEffect(() => saveToStorage('current_user_id', currentUserId), [currentUserId]);
  useEffect(() => saveToStorage('products', products), [products]);
  useEffect(() => saveToStorage('categories', categories), [categories]);
  useEffect(() => saveToStorage('cart', cart), [cart]);
  useEffect(() => saveToStorage('wishlist', wishlist), [wishlist]);
  useEffect(() => saveToStorage('orders', orders), [orders]);
  useEffect(() => saveToStorage('payments', payments), [payments]);
  useEffect(() => saveToStorage('commissions', commissions), [commissions]);
  useEffect(() => saveToStorage('withdrawals', withdrawals), [withdrawals]);
  useEffect(() => saveToStorage('partner_investments', partnerInvestments), [partnerInvestments]);
  useEffect(() => saveToStorage('profit_ledger', profitLedger), [profitLedger]);
  useEffect(() => saveToStorage('notifications', notifications), [notifications]);
  useEffect(() => saveToStorage('audit_logs', auditLogs), [auditLogs]);
  useEffect(() => saveToStorage('settings', settings), [settings]);
  useEffect(() => saveToStorage('referral_network', referralNetwork), [referralNetwork]);

  // Current logged in user object
  const currentUser = users.find(u => u.id === currentUserId) || null;

  // Switch demo user
  const switchUser = (userId) => {
    setCurrentUserId(userId);
    const targetUser = users.find(u => u.id === userId);
    if (targetUser) {
      addToast({
        title: `Switched Demo Persona`,
        message: `Now logged in as ${targetUser.name} (${targetUser.role.toUpperCase()})`,
        type: 'info'
      });
    } else {
      addToast({
        title: `Logged Out`,
        message: `Now browsing as a Guest visitor.`,
        type: 'info'
      });
    }
  };

  // Auth Simulation
  const login = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUserId(found.id);
      addToast({
        title: 'Login Successful',
        message: `Welcome back, ${found.name}!`,
        type: 'success'
      });
      return { success: true, user: found };
    }
    // Auto register if demo
    return { success: false, message: 'Invalid credentials. Use one of the demo accounts provided.' };
  };

  const logout = () => {
    setCurrentUserId(null);
    addToast({
      title: 'Logged Out',
      message: 'You have been signed out successfully.',
      type: 'info'
    });
  };

  const registerUser = ({ name, email, phone, password, role = 'customer', referralCode = '' }) => {
    // Check if email already exists
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'An account with this email already exists.' };
    }

    const newCode = (name.slice(0, 3).toUpperCase() + Math.floor(100 + Math.random() * 900));
    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email,
      phone: phone || '+92 300 0000000',
      role,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
      city: 'Islamabad',
      address: '',
      joinedDate: new Date().toISOString().slice(0, 10),
      status: 'active',
      referralCode: newCode,
      referredBy: referralCode.trim() || null,
      profileCompletion: 60,
      walletBalance: 0,
      pendingBalance: 0,
      totalEarned: 0,
      withdrawn: 0
    };

    setUsers(prev => [newUser, ...prev]);
    setCurrentUserId(newUser.id);

    // If referred by someone, link in tree
    if (referralCode) {
      addToast({
        title: 'Referral Applied',
        message: `Successfully signed up using referral code ${referralCode.toUpperCase()}!`,
        type: 'success'
      });
    }

    logAdminAction({
      action: 'New User Registered',
      module: 'Users',
      target: `${name} (${role})`,
      details: `Referred by: ${referralCode || 'Direct'}`
    });

    return { success: true, user: newUser };
  };

  const updateUserProfile = (updatedFields) => {
    setUsers(prev => prev.map(u => {
      if (u.id === currentUserId) {
        const updated = { ...u, ...updatedFields };
        // calculate completion
        let score = 30;
        if (updated.name) score += 15;
        if (updated.phone) score += 15;
        if (updated.city) score += 15;
        if (updated.address) score += 15;
        if (updated.avatar) score += 10;
        updated.profileCompletion = Math.min(100, score);
        return updated;
      }
      return u;
    }));
    addToast({
      title: 'Profile Updated',
      message: 'Your profile details have been saved successfully.',
      type: 'success'
    });
  };

  // Cart Operations
  const addToCart = (product, quantity = 1, selectedVariant = null) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.productId === product.id && item.selectedVariant === selectedVariant);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, {
          productId: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          category: product.categoryName,
          quantity,
          selectedVariant
        }];
      }
    });
    addToast({
      title: 'Added to Cart',
      message: `${quantity}x ${product.name} added to your cart.`,
      type: 'success'
    });
  };

  const updateCartQuantity = (productId, quantity, selectedVariant = null) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedVariant);
      return;
    }
    setCart(prev => prev.map(item => {
      if (item.productId === productId && item.selectedVariant === selectedVariant) {
        return { ...item, quantity };
      }
      return item;
    }));
  };

  const removeFromCart = (productId, selectedVariant = null) => {
    setCart(prev => prev.filter(item => !(item.productId === productId && item.selectedVariant === selectedVariant)));
    addToast({
      title: 'Removed from Cart',
      message: 'Item removed from shopping cart.',
      type: 'info'
    });
  };

  const clearCart = () => setCart([]);

  const cartSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartShippingFee = cartSubtotal >= (settings.general.freeShippingThreshold || 5000) || cart.length === 0 ? 0 : (settings.general.flatShippingFee || 250);
  const cartTotal = cartSubtotal + cartShippingFee;

  // Wishlist Operations
  const toggleWishlist = (productId) => {
    setWishlist(prev => {
      const exists = prev.includes(productId);
      if (exists) {
        addToast({ title: 'Removed from Wishlist', message: 'Item removed from your wishlist.', type: 'info' });
        return prev.filter(id => id !== productId);
      } else {
        addToast({ title: 'Added to Wishlist', message: 'Item saved to your wishlist.', type: 'success' });
        return [...prev, productId];
      }
    });
  };

  // Order Placement & Dynamic Commission Flow
  const createOrder = ({
    shippingAddress,
    paymentMethod,
    paymentProof = null,
    transactionId = '',
    accountTitle = '',
    accountNumber = '',
    appliedReferralCode = null
  }) => {
    const orderId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const effectiveReferral = appliedReferralCode || (currentUser?.referredBy) || 'AHM482';

    // Find affiliate sponsor
    const sponsor = users.find(u => u.referralCode === effectiveReferral && (u.role === 'affiliate' || u.role === 'admin'));

    // Calculate Commission
    const commRate = settings.commissions[1] || 0.10;
    const commAmount = Math.round(cartSubtotal * commRate);

    const isManualPayment = ['JazzCash', 'Easypaisa', 'Bank Transfer', 'Crypto'].includes(paymentMethod);
    const initialPaymentStatus = paymentMethod === 'Cash on Delivery' ? 'Pending' : (isManualPayment ? 'Pending Verification' : 'Approved');
    const initialOrderStatus = paymentMethod === 'Cash on Delivery' ? 'Processing' : (isManualPayment ? 'Payment Verification' : 'Processing');

    const newOrder = {
      id: orderId,
      userId: currentUser?.id || 'usr-guest',
      customerName: shippingAddress.fullName || currentUser?.name || 'Guest Buyer',
      customerEmail: shippingAddress.email || currentUser?.email || 'guest@example.com',
      customerPhone: shippingAddress.phone || currentUser?.phone || '+92 300 0000000',
      date: new Date().toISOString(),
      items: [...cart],
      subtotal: cartSubtotal,
      shippingFee: cartShippingFee,
      discountAmount: 0,
      total: cartTotal,
      paymentMethod,
      paymentStatus: initialPaymentStatus,
      orderStatus: initialOrderStatus,
      shippingAddress,
      affiliateAttribution: sponsor ? {
        referralCode: sponsor.referralCode,
        affiliateName: sponsor.name,
        affiliateId: sponsor.id,
        level: 1,
        commissionRate: commRate,
        commissionAmount: commAmount,
        commissionStatus: initialPaymentStatus === 'Approved' ? 'Approved' : 'Pending'
      } : null,
      timeline: [
        {
          status: 'Order Placed',
          time: new Date().toISOString(),
          description: `Order created by ${shippingAddress.fullName || currentUser?.name || 'Customer'}`
        },
        ...(isManualPayment && paymentProof ? [{
          status: 'Payment Proof Submitted',
          time: new Date().toISOString(),
          description: `${paymentMethod} proof uploaded with TxID: ${transactionId || 'N/A'}`
        }] : [])
      ]
    };

    setOrders(prev => [newOrder, ...prev]);

    // If manual payment, create payment review ticket
    if (isManualPayment && paymentProof) {
      const newPayment = {
        id: `PAY-${Math.floor(8000 + Math.random() * 1999)}`,
        orderId,
        userId: currentUser?.id || 'usr-guest',
        customerName: shippingAddress.fullName || currentUser?.name || 'Customer',
        method: paymentMethod,
        amount: cartTotal,
        transactionId: transactionId || `TX-${Date.now().toString().slice(-6)}`,
        accountNumber: accountNumber || 'N/A',
        accountTitle: accountTitle || shippingAddress.fullName || 'N/A',
        proofImage: paymentProof,
        submittedAt: new Date().toISOString(),
        status: 'Pending Verification',
        reviewedBy: null,
        reviewedAt: null,
        rejectionReason: null
      };
      setPayments(prev => [newPayment, ...prev]);
    }

    // Allocate commission record
    if (sponsor) {
      const newCommission = {
        id: `COMM-${Math.floor(500 + Math.random() * 499)}`,
        affiliateId: sponsor.id,
        affiliateCode: sponsor.referralCode,
        orderId,
        customerName: shippingAddress.fullName || currentUser?.name || 'Customer',
        date: new Date().toISOString(),
        level: 1,
        rate: `${(commRate * 100).toFixed(0)}%`,
        rateMultiplier: commRate,
        orderAmount: cartSubtotal,
        commissionAmount: commAmount,
        status: initialPaymentStatus === 'Approved' ? 'Approved' : 'Pending',
        approvedAt: initialPaymentStatus === 'Approved' ? new Date().toISOString() : null
      };
      setCommissions(prev => [newCommission, ...prev]);

      // Update sponsor pending balance
      setUsers(prev => prev.map(u => {
        if (u.id === sponsor.id) {
          return {
            ...u,
            pendingBalance: (u.pendingBalance || 0) + commAmount
          };
        }
        return u;
      }));
    }

    // Add admin notification
    addNotification({
      targetRole: 'admin',
      targetUserId: 'usr-admin-01',
      title: 'New Order Placed',
      message: `Order #${orderId} for Rs. ${cartTotal.toLocaleString()} placed by ${shippingAddress.fullName || 'Customer'}.`,
      type: 'order',
      link: '/admin/orders'
    });

    logAdminAction({
      action: 'Order Placed',
      module: 'Orders',
      target: `#${orderId}`,
      details: `Total: Rs. ${cartTotal.toLocaleString()} via ${paymentMethod}`
    });

    clearCart();
    return newOrder;
  };

  // Payment Verification by Admin
  const verifyPayment = (paymentId, decision, rejectionReason = '') => {
    const payment = payments.find(p => p.id === paymentId);
    if (!payment) return;

    const isApproved = decision === 'approve';
    const newStatus = isApproved ? 'Approved' : 'Rejected';

    // Update payment record
    setPayments(prev => prev.map(p => {
      if (p.id === paymentId) {
        return {
          ...p,
          status: newStatus,
          reviewedBy: currentUser?.name || 'Super Admin',
          reviewedAt: new Date().toISOString(),
          rejectionReason: isApproved ? null : rejectionReason
        };
      }
      return p;
    }));

    // Update corresponding order
    setOrders(prev => prev.map(order => {
      if (order.id === payment.orderId) {
        const updatedTimeline = [
          ...order.timeline,
          {
            status: isApproved ? 'Payment Verified' : 'Payment Rejected',
            time: new Date().toISOString(),
            description: isApproved
              ? `Payment of Rs. ${payment.amount.toLocaleString()} verified by Admin`
              : `Payment rejected. Reason: ${rejectionReason}`
          }
        ];
        return {
          ...order,
          paymentStatus: newStatus,
          orderStatus: isApproved ? 'Processing' : 'Payment Verification',
          timeline: updatedTimeline,
          affiliateAttribution: order.affiliateAttribution ? {
            ...order.affiliateAttribution,
            commissionStatus: isApproved ? 'Approved' : 'Rejected'
          } : null
        };
      }
      return order;
    }));

    // Update Commission status and wallet for affiliate
    if (isApproved) {
      setCommissions(prev => prev.map(c => {
        if (c.orderId === payment.orderId) {
          // Credit wallet balance
          setUsers(userList => userList.map(u => {
            if (u.id === c.affiliateId) {
              return {
                ...u,
                walletBalance: (u.walletBalance || 0) + c.commissionAmount,
                pendingBalance: Math.max(0, (u.pendingBalance || 0) - c.commissionAmount),
                totalEarned: (u.totalEarned || 0) + c.commissionAmount
              };
            }
            return u;
          }));
          return { ...c, status: 'Approved', approvedAt: new Date().toISOString() };
        }
        return c;
      }));
    }

    addToast({
      title: isApproved ? 'Payment Approved' : 'Payment Rejected',
      message: `Payment ${payment.id} has been marked as ${newStatus}.`,
      type: isApproved ? 'success' : 'error'
    });

    logAdminAction({
      action: isApproved ? 'Approved Payment Proof' : 'Rejected Payment Proof',
      module: 'Payments',
      target: `${payment.id} (${payment.orderId})`,
      details: isApproved ? `Verified amount Rs. ${payment.amount.toLocaleString()}` : `Reason: ${rejectionReason}`
    });
  };

  // Order Status Updater by Admin
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          orderStatus: newStatus,
          timeline: [
            ...o.timeline,
            {
              status: newStatus,
              time: new Date().toISOString(),
              description: `Status updated to ${newStatus} by admin team`
            }
          ]
        };
      }
      return o;
    }));
    addToast({
      title: 'Order Status Updated',
      message: `Order #${orderId} is now ${newStatus}.`,
      type: 'info'
    });
  };

  // Withdrawals Submission & Admin Handling
  const requestWithdrawal = ({ amount, paymentMethod, accountDetails }) => {
    const feeCalculation = calculateWithdrawalFee(amount, settings.withdrawals.feePercent || 5.0);
    const wdrId = `WDR-${Math.floor(900 + Math.random() * 999)}`;

    if ((currentUser?.walletBalance || 0) < amount) {
      addToast({
        title: 'Insufficient Balance',
        message: 'You do not have enough available balance to request this withdrawal.',
        type: 'error'
      });
      return false;
    }

    const newWithdrawal = {
      id: wdrId,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      requestedAmount: amount,
      feePercent: feeCalculation.feePercent,
      feeAmount: feeCalculation.feeAmount,
      netAmount: feeCalculation.netAmount,
      paymentMethod,
      accountDetails,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      processedAt: null,
      transactionRef: null
    };

    setWithdrawals(prev => [newWithdrawal, ...prev]);

    // Deduct from wallet immediately
    setUsers(prev => prev.map(u => {
      if (u.id === currentUser.id) {
        return {
          ...u,
          walletBalance: Math.max(0, (u.walletBalance || 0) - amount),
          withdrawn: (u.withdrawn || 0) + feeCalculation.netAmount
        };
      }
      return u;
    }));

    addNotification({
      targetRole: 'admin',
      targetUserId: 'usr-admin-01',
      title: 'New Withdrawal Requested',
      message: `${currentUser.name} requested withdrawal of Rs. ${amount.toLocaleString()} (Net: Rs. ${feeCalculation.netAmount.toLocaleString()}).`,
      type: 'withdrawal',
      link: '/admin/withdrawals'
    });

    addToast({
      title: 'Withdrawal Submitted',
      message: `Your request for Rs. ${amount.toLocaleString()} (Net Rs. ${feeCalculation.netAmount.toLocaleString()}) has been submitted for processing.`,
      type: 'success'
    });

    return true;
  };

  const verifyWithdrawal = (withdrawalId, decision, transactionRef = '') => {
    const isApproved = decision === 'approve';
    const newStatus = isApproved ? 'Approved' : 'Rejected';

    setWithdrawals(prev => prev.map(w => {
      if (w.id === withdrawalId) {
        return {
          ...w,
          status: newStatus,
          processedAt: new Date().toISOString(),
          transactionRef: transactionRef || `REF-${Date.now().toString().slice(-6)}`
        };
      }
      return w;
    }));

    addToast({
      title: isApproved ? 'Withdrawal Approved' : 'Withdrawal Rejected',
      message: `Withdrawal ${withdrawalId} has been marked as ${newStatus}.`,
      type: isApproved ? 'success' : 'error'
    });

    logAdminAction({
      action: isApproved ? 'Approved Withdrawal' : 'Rejected Withdrawal',
      module: 'Withdrawals',
      target: withdrawalId,
      details: isApproved ? `Disbursed with ref: ${transactionRef}` : 'Request rejected by admin'
    });
  };

  // Notification helper
  const addNotification = (notif) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      read: false,
      timestamp: new Date().toISOString(),
      ...notif
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (notifId) => {
    setNotifications(prev => prev.map(n => n.id === notifId ? { ...n, read: true } : n));
  };

  // Admin audit log helper
  const logAdminAction = ({ action, module, target, details }) => {
    const newLog = {
      id: `LOG-${Math.floor(300 + Math.random() * 699)}`,
      adminName: currentUser?.name || 'Zubair Khan (Super Admin)',
      action,
      module,
      target,
      timestamp: new Date().toISOString(),
      ipAddress: '111.119.187.42',
      status: 'Success',
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Product Catalog CRUD
  const addProduct = (productData) => {
    const newProd = {
      id: `prod-${Date.now()}`,
      slug: productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      rating: 5.0,
      reviewCount: 0,
      featured: false,
      badge: 'New Arrival',
      images: productData.images?.length ? productData.images : ['https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop'],
      inStock: (productData.stock || 0) > 0,
      ...productData
    };
    setProducts(prev => [newProd, ...prev]);
    addToast({ title: 'Product Added', message: `${newProd.name} has been published.`, type: 'success' });
    logAdminAction({ action: 'Created Product', module: 'Catalog', target: newProd.name, details: `SKU / Price: Rs. ${newProd.price}` });
  };

  const updateProduct = (productId, updatedData) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...updatedData } : p));
    addToast({ title: 'Product Updated', message: 'Product information saved.', type: 'success' });
  };

  const deleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    addToast({ title: 'Product Removed', message: 'Product deleted from store.', type: 'info' });
  };

  // Commission Settings Update
  const updateCommissionRates = (newRates) => {
    setSettings(prev => ({ ...prev, commissions: newRates }));
    addToast({ title: 'Commission Rates Saved', message: 'Multi-level tier rates have been updated.', type: 'success' });
    logAdminAction({ action: 'Updated Commission Rates', module: 'Settings', target: 'Commission Matrix', details: JSON.stringify(newRates) });
  };

  // Reset all mock demo state
  const resetDemoData = () => {
    localStorage.clear();
    setUsers(initialUsers);
    setCurrentUserId('usr-customer-01');
    setProducts(initialProducts);
    setCategories(initialCategories);
    setCart([]);
    setWishlist(['prod-watch-01']);
    setOrders(initialOrders);
    setPayments(initialPayments);
    setCommissions(initialCommissions);
    setWithdrawals(initialWithdrawals);
    setPartnerInvestments(initialPartnerInvestments);
    setProfitLedger(initialProfitLedger);
    setNotifications(initialNotifications);
    setAuditLogs(initialAuditLogs);
    setSettings(initialSettings);
    setReferralNetwork(initialReferralNetwork);
    addToast({ title: 'Demo Data Reset', message: 'All states have been restored to initial factory defaults.', type: 'info' });
  };

  return (
    <AppContext.Provider value={{
      darkMode,
      toggleDarkMode,
      toasts,
      addToast,
      removeToast,
      users,
      currentUser,
      currentUserId,
      switchUser,
      login,
      logout,
      registerUser,
      updateUserProfile,
      products,
      categories,
      addProduct,
      updateProduct,
      deleteProduct,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      cartSubtotal,
      cartShippingFee,
      cartTotal,
      wishlist,
      toggleWishlist,
      orders,
      createOrder,
      updateOrderStatus,
      payments,
      verifyPayment,
      commissions,
      referralNetwork,
      withdrawals,
      requestWithdrawal,
      verifyWithdrawal,
      partnerInvestments,
      profitLedger,
      notifications,
      markNotificationAsRead,
      addNotification,
      auditLogs,
      logAdminAction,
      settings,
      updateCommissionRates,
      resetDemoData
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
