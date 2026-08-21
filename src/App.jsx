import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AppProvider } from './store/AppContext';

// Layouts
import PublicLayout from './layouts/PublicLayout';
import CustomerLayout from './layouts/CustomerLayout';
import AffiliateLayout from './layouts/AffiliateLayout';
import PartnerLayout from './layouts/PartnerLayout';
import AdminLayout from './layouts/AdminLayout';

// Public Pages
import HomePage from './pages/public/HomePage';
import ShopPage from './pages/public/ShopPage';
import ProductDetailPage from './pages/public/ProductDetailPage';
import CartPage from './pages/public/CartPage';
import CheckoutPage from './pages/public/CheckoutPage';
import OrderSuccessPage from './pages/public/OrderSuccessPage';
import CategoriesPage from './pages/public/CategoriesPage';
import BecomeAffiliatePage from './pages/public/BecomeAffiliatePage';
import BecomePartnerPage from './pages/public/BecomePartnerPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

// Customer Pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerOrdersPage from './pages/customer/CustomerOrdersPage';
import CustomerWishlistPage from './pages/customer/CustomerWishlistPage';
import CustomerAddressesPage from './pages/customer/CustomerAddressesPage';
import CustomerProfilePage from './pages/customer/CustomerProfilePage';
import CustomerNotificationsPage from './pages/customer/CustomerNotificationsPage';

// Affiliate Pages
import AffiliateDashboard from './pages/affiliate/AffiliateDashboard';
import AffiliateReferralsPage from './pages/affiliate/AffiliateReferralsPage';
import AffiliateNetworkPage from './pages/affiliate/AffiliateNetworkPage';
import AffiliateCommissionsPage from './pages/affiliate/AffiliateCommissionsPage';
import AffiliateWalletPage from './pages/affiliate/AffiliateWalletPage';
import AffiliateWithdrawalsPage from './pages/affiliate/AffiliateWithdrawalsPage';
import AffiliateProfilePage from './pages/affiliate/AffiliateProfilePage';

// Partner Pages
import PartnerDashboard from './pages/partner/PartnerDashboard';
import PartnerInvestmentsPage from './pages/partner/PartnerInvestmentsPage';
import PartnerProfitPage from './pages/partner/PartnerProfitPage';
import PartnerWithdrawalsPage from './pages/partner/PartnerWithdrawalsPage';
import PartnerProfilePage from './pages/partner/PartnerProfilePage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminAffiliatesPage from './pages/admin/AdminAffiliatesPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import AdminPaymentsPage from './pages/admin/AdminPaymentsPage';
import AdminReturnsPage from './pages/admin/AdminReturnsPage';
import AdminCommissionsPage from './pages/admin/AdminCommissionsPage';
import AdminWithdrawalsPage from './pages/admin/AdminWithdrawalsPage';
import AdminPartnersPage from './pages/admin/AdminPartnersPage';
import AdminReportsPage from './pages/admin/AdminReportsPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminAuditLogsPage from './pages/admin/AdminAuditLogsPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';

function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center space-y-4">
      <div className="text-6xl font-black text-amber-500 font-display">404</div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h2>
      <p className="text-xs text-slate-500 max-w-sm">The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="px-6 py-3 rounded-xl bg-slate-900 dark:bg-amber-600 text-white font-bold text-xs">
        Return to Home &rarr;
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Storefront Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="shop" element={<ShopPage />} />
            <Route path="category/:id" element={<ShopPage />} />
            <Route path="product/:id" element={<ProductDetailPage />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="order-success/:id" element={<OrderSuccessPage />} />
            <Route path="categories" element={<CategoriesPage />} />
            <Route path="become-affiliate" element={<BecomeAffiliatePage />} />
            <Route path="become-partner" element={<BecomePartnerPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* Customer Portal */}
          <Route path="/account" element={<CustomerLayout />}>
            <Route index element={<CustomerDashboard />} />
            <Route path="orders" element={<CustomerOrdersPage />} />
            <Route path="wishlist" element={<CustomerWishlistPage />} />
            <Route path="addresses" element={<CustomerAddressesPage />} />
            <Route path="profile" element={<CustomerProfilePage />} />
            <Route path="notifications" element={<CustomerNotificationsPage />} />
          </Route>

          {/* Affiliate Portal */}
          <Route path="/affiliate" element={<AffiliateLayout />}>
            <Route index element={<Navigate to="/affiliate/dashboard" replace />} />
            <Route path="dashboard" element={<AffiliateDashboard />} />
            <Route path="referrals" element={<AffiliateReferralsPage />} />
            <Route path="network" element={<AffiliateNetworkPage />} />
            <Route path="commissions" element={<AffiliateCommissionsPage />} />
            <Route path="wallet" element={<AffiliateWalletPage />} />
            <Route path="withdrawals" element={<AffiliateWithdrawalsPage />} />
            <Route path="profile" element={<AffiliateProfilePage />} />
          </Route>

          {/* Partner Portal */}
          <Route path="/partner" element={<PartnerLayout />}>
            <Route index element={<Navigate to="/partner/dashboard" replace />} />
            <Route path="dashboard" element={<PartnerDashboard />} />
            <Route path="investments" element={<PartnerInvestmentsPage />} />
            <Route path="profit" element={<PartnerProfitPage />} />
            <Route path="withdrawals" element={<PartnerWithdrawalsPage />} />
            <Route path="profile" element={<PartnerProfilePage />} />
          </Route>

          {/* Admin Independent Login */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Admin Backoffice */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="affiliates" element={<AdminAffiliatesPage />} />
            <Route path="products" element={<AdminProductsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
            <Route path="orders" element={<AdminOrdersPage />} />
            <Route path="payments" element={<AdminPaymentsPage />} />
            <Route path="returns" element={<AdminReturnsPage />} />
            <Route path="commissions" element={<AdminCommissionsPage />} />
            <Route path="withdrawals" element={<AdminWithdrawalsPage />} />
            <Route path="partners" element={<AdminPartnersPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="audit-logs" element={<AdminAuditLogsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
