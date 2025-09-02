import React, { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useUserStore } from './store/userStore'
import Header from './components/Header'
import Footer from './components/Footer'
import ShoppingCart from './components/ShoppingCart'
import Analytics from './components/Analytics'
import { AdminAuthProvider } from './contexts/AdminAuthContext'
import ProtectedRoute from './components/admin/ProtectedRoute'
import './i18n'
import './App.css'

// Import pages
const HomePage = React.lazy(() => import('./pages/HomePage'))
const ProductsPage = React.lazy(() => import('./pages/ProductsPage'))
const ProductDetailPage = React.lazy(() => import('./pages/ProductDetailPage'))
const CategoriesPage = React.lazy(() => import('./pages/CategoriesPage'))
const CartPage = React.lazy(() => import('./pages/CartPage'))
const CheckoutPage = React.lazy(() => import('./pages/CheckoutPage'))
const AboutPage = React.lazy(() => import('./pages/AboutPage'))
const ContactPage = React.lazy(() => import('./pages/ContactPage'))
const LoginPage = React.lazy(() => import('./pages/LoginPage'))
const RegisterPage = React.lazy(() => import('./pages/RegisterPage'))
const AccountPage = React.lazy(() => import('./pages/AccountPage'))
const WishlistPage = React.lazy(() => import('./pages/WishlistPage'))

        // Import admin pages
        const AdminLayout = React.lazy(() => import('./components/admin/AdminLayout'))
        const AdminLogin = React.lazy(() => import('./pages/admin/AdminLogin'))
        const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'))
        const AdminProducts = React.lazy(() => import('./pages/admin/AdminProducts'))
        const AdminAddProduct = React.lazy(() => import('./pages/admin/AdminAddProduct'))
        const AdminEditProduct = React.lazy(() => import('./pages/admin/AdminEditProduct'))
        const AdminCategories = React.lazy(() => import('./pages/admin/AdminCategories'))
        const AdminOrders = React.lazy(() => import('./pages/admin/AdminOrders'))
        const AdminCustomers = React.lazy(() => import('./pages/admin/AdminCustomers'))
        const AdminAnalytics = React.lazy(() => import('./pages/admin/AdminAnalytics'))
        const AdminSettings = React.lazy(() => import('./pages/admin/AdminSettings'))

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="loading-shimmer w-32 h-8 rounded"></div>
  </div>
)

function App() {
  const { initialize } = useUserStore()

  useEffect(() => {
    // Initialize user authentication state
    initialize()
  }, [initialize])

  return (
    <AdminAuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-background">
          {/* Analytics tracking component */}
          <Analytics />
          
          {/* Header */}
          <Header />
          
          {/* Main content */}
          <main className="flex-1">
            <React.Suspense fallback={<LoadingSpinner />}>
              <Routes>
              {/* Public routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/categories" element={<CategoriesPage />} />
              <Route path="/categories/:slug" element={<ProductsPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              
                        {/* Admin routes */}
                        <Route path="/admin/login" element={<AdminLogin />} />
                        <Route path="/admin" element={
                          <ProtectedRoute>
                            <AdminLayout />
                          </ProtectedRoute>
                        }>
                          <Route index element={<AdminDashboard />} />
                          <Route path="products" element={<AdminProducts />} />
                          <Route path="products/add" element={<AdminAddProduct />} />
                          <Route path="products/:id/edit" element={<AdminEditProduct />} />
                          <Route path="categories" element={<AdminCategories />} />
                          <Route path="orders" element={<AdminOrders />} />
                          <Route path="customers" element={<AdminCustomers />} />
                          <Route path="analytics" element={<AdminAnalytics />} />
                          <Route path="settings" element={<AdminSettings />} />
                        </Route>
              
              {/* Catch all route for 404 */}
              <Route path="*" element={
                <div className="container-custom section-padding text-center">
                  <h1 className="heading-1 mb-4">404 - Page Not Found</h1>
                  <p className="body-text mb-8">The page you're looking for doesn't exist.</p>
                  <a href="/" className="btn-flower">Go Home</a>
                </div>
              } />
            </Routes>
          </React.Suspense>
        </main>
        
        {/* Footer */}
        <Footer />
        
        {/* Shopping Cart Slide-out */}
        <ShoppingCart />
      </div>
    </Router>
    </AdminAuthProvider>
  )
}

export default App
