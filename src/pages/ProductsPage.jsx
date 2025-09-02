import React, { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Filter, Grid, List, SortAsc } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import ProductCard from '../components/ProductCard'
import { trackUserAction } from '../lib/supabase'

const ProductsPage = () => {
  const { t } = useTranslation()
  const { slug } = useParams() // Category slug if coming from category route
  const [searchParams, setSearchParams] = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('newest')
  const [filters, setFilters] = useState({
    priceRange: [0, 200],
    categories: [],
    inStock: true
  })

  // Mock products data - in real app, this would come from Supabase
  useEffect(() => {
    setLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      const mockProducts = [
        {
          id: '1',
          name: 'Classic Red Rose Bouquet',
          slug: 'classic-red-rose-bouquet',
          price: 45.00,
          compare_price: 60.00,
          image_url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600',
          short_description: 'Beautiful bouquet of 12 fresh red roses',
          category: { name: 'Roses' },
          stock_quantity: 25,
          average_rating: 4.8,
          review_count: 124,
          is_featured: true
        },
        {
          id: '2',
          name: 'Spring Tulip Mix',
          slug: 'spring-tulip-mix',
          price: 32.00,
          compare_price: 42.00,
          image_url: 'https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=600',
          short_description: 'Colorful mix of fresh spring tulips',
          category: { name: 'Tulips' },
          stock_quantity: 35,
          average_rating: 4.6,
          review_count: 89
        },
        {
          id: '3',
          name: 'Exotic Purple Orchid',
          slug: 'exotic-purple-orchid',
          price: 65.00,
          compare_price: 85.00,
          image_url: 'https://images.unsplash.com/photo-1452827073306-6e6e661baf57?w=600',
          short_description: 'Stunning purple orchid plant',
          category: { name: 'Orchids' },
          stock_quantity: 12,
          average_rating: 4.9,
          review_count: 67
        },
        {
          id: '4',
          name: 'Bright Sunflower Bouquet',
          slug: 'bright-sunflower-bouquet',
          price: 35.00,
          compare_price: 45.00,
          image_url: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=600',
          short_description: 'Cheerful bouquet of bright sunflowers',
          category: { name: 'Sunflowers' },
          stock_quantity: 28,
          average_rating: 4.7,
          review_count: 156
        },
        {
          id: '5',
          name: 'White Lily Arrangement',
          slug: 'white-lily-arrangement',
          price: 55.00,
          compare_price: 70.00,
          image_url: 'https://images.unsplash.com/photo-1524386416438-98b9b2d4b433?w=600',
          short_description: 'Elegant white lily arrangement',
          category: { name: 'Lilies' },
          stock_quantity: 18,
          average_rating: 4.8,
          review_count: 92
        },
        {
          id: '6',
          name: 'Pink Rose Garden Bouquet',
          slug: 'pink-rose-garden-bouquet',
          price: 38.00,
          compare_price: 50.00,
          image_url: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600',
          short_description: 'Romantic pink roses with baby\'s breath',
          category: { name: 'Roses' },
          stock_quantity: 30,
          average_rating: 4.6,
          review_count: 78
        }
      ]

      // Filter by category if slug is provided
      let filteredProducts = mockProducts
      if (slug) {
        filteredProducts = mockProducts.filter(product => 
          product.category.name.toLowerCase() === slug.replace('-', ' ')
        )
      }

      setProducts(filteredProducts)
      setLoading(false)
    }, 1000)

    // Track page view
    trackUserAction('products_page_view', {
      category_slug: slug,
      search_params: Object.fromEntries(searchParams)
    })
  }, [slug, searchParams])

  const handleSortChange = (newSort) => {
    setSortBy(newSort)
    trackUserAction('products_sort_change', { sort_by: newSort })
    
    // Apply sorting logic here
    const sorted = [...products].sort((a, b) => {
      switch (newSort) {
        case 'price_low':
          return a.price - b.price
        case 'price_high':
          return b.price - a.price
        case 'rating':
          return (b.average_rating || 0) - (a.average_rating || 0)
        case 'popular':
          return (b.review_count || 0) - (a.review_count || 0)
        default: // newest
          return 0
      }
    })
    setProducts(sorted)
  }

  const handleViewModeChange = (mode) => {
    setViewMode(mode)
    trackUserAction('products_view_mode_change', { view_mode: mode })
  }

  const getPageTitle = () => {
    if (slug) {
      return slug.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' ')
    }
    return t('navigation.products')
  }

  const getPageDescription = () => {
    if (slug) {
      return `Browse our collection of beautiful ${slug.replace('-', ' ')}`
    }
    return 'Discover our complete collection of fresh, beautiful flowers'
  }

  if (loading) {
    return (
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="loading-shimmer aspect-square"></div>
              <div className="p-4 space-y-3">
                <div className="loading-shimmer h-4 w-3/4"></div>
                <div className="loading-shimmer h-3 w-1/2"></div>
                <div className="loading-shimmer h-8 w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="container-custom py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="heading-2 mb-2">{getPageTitle()}</h1>
              <p className="body-text text-gray-600">{getPageDescription()}</p>
              <div className="flex items-center mt-4 space-x-4 text-sm text-gray-500">
                <span>{products.length} products found</span>
                {slug && (
                  <Badge variant="secondary" className="bg-pink-100 text-pink-700">
                    Category: {getPageTitle()}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-navy-900 mb-4 flex items-center">
                <Filter size={20} className="mr-2" />
                Filters
              </h3>
              
              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-navy-700 mb-3">{t('products.filters.priceRange')}</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">Under $25</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">$25 - $50</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">$50 - $100</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-sm">Over $100</span>
                  </label>
                </div>
              </div>

              {/* Availability */}
              <div className="mb-6">
                <h4 className="font-medium text-navy-700 mb-3">{t('products.filters.availability')}</h4>
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" defaultChecked />
                  <span className="text-sm">{t('products.inStock')}</span>
                </label>
              </div>

              {/* Categories (if not on category page) */}
              {!slug && (
                <div className="mb-6">
                  <h4 className="font-medium text-navy-700 mb-3">{t('products.filters.category')}</h4>
                  <div className="space-y-2">
                    {['Roses', 'Tulips', 'Lilies', 'Orchids', 'Sunflowers'].map((category) => (
                      <label key={category} className="flex items-center">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                <span className="text-sm text-gray-600">
                  Showing {products.length} products
                </span>
              </div>

              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <div className="flex items-center space-x-2">
                  <SortAsc size={16} className="text-gray-500" />
                  <select
                    value={sortBy}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="text-sm border border-gray-300 rounded px-3 py-1 focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
                  >
                    <option value="newest">{t('products.filters.newest')}</option>
                    <option value="price_low">{t('products.filters.priceLowToHigh')}</option>
                    <option value="price_high">{t('products.filters.priceHighToLow')}</option>
                    <option value="rating">Highest Rated</option>
                    <option value="popular">{t('products.filters.popular')}</option>
                  </select>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center border border-gray-300 rounded">
                  <button
                    onClick={() => handleViewModeChange('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-pink-500 text-white' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    <Grid size={16} />
                  </button>
                  <button
                    onClick={() => handleViewModeChange('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-pink-500 text-white' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                    <List size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Products */}
            {products.length === 0 ? (
              <div className="text-center py-12">
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {t('products.noProducts')}
                </h3>
                <p className="text-gray-500 mb-6">
                  Try adjusting your filters or browse all products.
                </p>
                <Button className="btn-flower">
                  Browse All Products
                </Button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'product-grid' : 'space-y-4'}>
                {products.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product}
                    className={viewMode === 'list' ? 'flex flex-row' : ''}
                  />
                ))}
              </div>
            )}

            {/* Load More / Pagination */}
            <div className="text-center mt-12">
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                Load More Products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsPage

