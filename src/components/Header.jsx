import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, ShoppingCart, User, Menu, X, Globe, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '../store/cartStore'
import { useUserStore } from '../store/userStore'
import { trackUserAction } from '../lib/supabase'

const Header = () => {
  const { t, i18n } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { items, getItemsCount, toggleCart } = useCartStore()
  const { user } = useUserStore()

  const itemsCount = getItemsCount()

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en'
    i18n.changeLanguage(newLang)
    trackUserAction('language_change', { from: i18n.language, to: newLang })
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      trackUserAction('search', { query: searchQuery })
      // Navigate to search results page
      // This will be implemented when we create the search page
      console.log('Searching for:', searchQuery)
    }
  }

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen)
    trackUserAction('menu_toggle', { is_open: !isMenuOpen })
  }

  const handleCartClick = () => {
    toggleCart()
    trackUserAction('cart_toggle')
  }

  const navigationItems = [
    { key: 'home', href: '/', label: t('navigation.home') },
    { key: 'products', href: '/products', label: t('navigation.products') },
    { key: 'categories', href: '/categories', label: t('navigation.categories') },
    { key: 'about', href: '/about', label: t('navigation.about') },
    { key: 'contact', href: '/contact', label: t('navigation.contact') }
  ]

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-indigo-700 text-white py-2">
        <div className="container-custom">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <span>{t('footer.contact.phone')}: +1 (555) 123-4567</span>
              <span>{t('footer.contact.email')}: info@flowerstore.com</span>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center space-x-1 hover:text-pink-300 transition-colors"
              >
                <Globe size={16} />
                <span>{i18n.language === 'en' ? 'العربية' : 'English'}</span>
              </button>
              <div className="flex items-center space-x-2">
                <span className="text-xs">Follow us:</span>
                <a href="#" className="hover:text-pink-300 transition-colors">Facebook</a>
                <a href="#" className="hover:text-pink-300 transition-colors">Instagram</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">🌸</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Flower Store</h1>
              <p className="text-xs text-gray-500">{t('hero.subtitle')}</p>
            </div>
          </Link>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="flex w-full">
              <Input
                type="text"
                placeholder={t('common.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="rounded-r-none border-r-0"
              />
              <Button
                type="submit"
                className="rounded-l-none bg-pink-500 hover:bg-pink-600"
              >
                <Search size={20} />
              </Button>
            </form>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Wishlist */}
            <Link
              to="/wishlist"
              className="hidden md:flex items-center space-x-1 text-navy-700 hover:text-pink-500 transition-colors"
            >
              <Heart size={20} />
              <span className="text-sm">{t('navigation.wishlist')}</span>
            </Link>

            {/* User Account */}
            <Link
              to={user ? "/account" : "/login"}
              className="hidden md:flex items-center space-x-1 text-indigo-700 hover:text-pink-500 transition-colors"
            >
              <User size={20} />
              <span className="text-sm">
                {user ? t('navigation.account') : t('navigation.login')}
              </span>
            </Link>

            {/* Shopping Cart */}
            <button
              onClick={handleCartClick}
              className="relative flex items-center space-x-1 text-indigo-700 hover:text-pink-500 transition-colors"
            >
              <ShoppingCart size={20} />
              <span className="hidden md:inline text-sm">{t('navigation.cart')}</span>
              {itemsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs min-w-[20px] h-5 flex items-center justify-center rounded-full">
                  {itemsCount}
                </Badge>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={handleMenuToggle}
              className="md:hidden text-indigo-700 hover:text-pink-500 transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <form onSubmit={handleSearch} className="flex">
            <Input
              type="text"
              placeholder={t('common.search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="rounded-r-none border-r-0"
            />
            <Button
              type="submit"
              className="rounded-l-none bg-pink-500 hover:bg-pink-600"
            >
              <Search size={20} />
            </Button>
          </form>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="bg-indigo-50 border-t border-gray-200">
        <div className="container-custom">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center space-x-8 py-4">
            {navigationItems.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className="nav-link"
                onClick={() => trackUserAction('navigation_click', { page: item.key })}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  className="block py-2 px-4 text-indigo-700 hover:text-pink-500 hover:bg-pink-50 rounded transition-colors"
                  onClick={() => {
                    setIsMenuOpen(false)
                    trackUserAction('mobile_navigation_click', { page: item.key })
                  }}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile User Actions */}
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                <Link
                  to="/wishlist"
                  className="flex items-center space-x-2 py-2 px-4 text-indigo-700 hover:text-pink-500 hover:bg-pink-50 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Heart size={20} />
                  <span>{t('navigation.wishlist')}</span>
                </Link>
                
                <Link
                  to={user ? "/account" : "/login"}
                  className="flex items-center space-x-2 py-2 px-4 text-indigo-700 hover:text-pink-500 hover:bg-pink-50 rounded transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User size={20} />
                  <span>{user ? t('navigation.account') : t('navigation.login')}</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Header

