import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '../store/cartStore'
import { trackProductView, trackUserAction } from '../lib/supabase'

const ProductCard = ({ product, className = '' }) => {
  const { t } = useTranslation()
  const { addItem } = useCartStore()
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [viewStartTime, setViewStartTime] = useState(null)

  // Track when product card comes into view
  useEffect(() => {
    const startTime = Date.now()
    setViewStartTime(startTime)
    
    // Track product view
    trackProductView(product.id, 0)
    
    return () => {
      // Track time spent viewing this product card
      const timeSpent = Math.round((Date.now() - startTime) / 1000)
      trackProductView(product.id, timeSpent)
    }
  }, [product.id])

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    addItem(product)
    trackUserAction('add_to_cart_from_card', {
      product_id: product.id,
      product_name: product.name,
      price: product.price
    })
  }

  const handleWishlistToggle = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    setIsWishlisted(!isWishlisted)
    trackUserAction('wishlist_toggle', {
      product_id: product.id,
      product_name: product.name,
      action: !isWishlisted ? 'add' : 'remove'
    })
  }

  const handleQuickView = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    trackUserAction('quick_view', {
      product_id: product.id,
      product_name: product.name
    })
    
    // TODO: Implement quick view modal
    console.log('Quick view for:', product.name)
  }

  const handleCardClick = () => {
    trackUserAction('product_card_click', {
      product_id: product.id,
      product_name: product.name
    })
  }

  const discountPercentage = product.compare_price 
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0

  const averageRating = product.average_rating || 0
  const reviewCount = product.review_count || 0

  return (
    <div className={`product-card group ${className}`}>
      <Link 
        to={`/products/${product.slug || product.id}`}
        onClick={handleCardClick}
        className="block"
      >
        {/* Product Image */}
        <div className="relative overflow-hidden aspect-square bg-gray-100">
          <img
            src={product.image_url || '/placeholder-flower.jpg'}
            alt={product.name}
            className="product-image w-full h-full object-cover"
            loading="lazy"
          />
          
          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <Badge className="absolute top-2 left-2 bg-red-500 text-white">
              -{discountPercentage}%
            </Badge>
          )}
          
          {/* Stock Status */}
          {product.stock_quantity === 0 && (
            <Badge className="absolute top-2 right-2 bg-gray-500 text-white">
              {t('products.outOfStock')}
            </Badge>
          )}
          
          {/* Featured Badge */}
          {product.is_featured && (
            <Badge className="absolute top-2 right-2 bg-gold-500 text-white">
              Featured
            </Badge>
          )}

          {/* Hover Actions */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant="secondary"
                className="bg-white text-navy-700 hover:bg-gray-100"
                onClick={handleQuickView}
              >
                <Eye size={16} />
              </Button>
              
              <Button
                size="sm"
                variant="secondary"
                className={`bg-white hover:bg-gray-100 ${
                  isWishlisted ? 'text-red-500' : 'text-navy-700'
                }`}
                onClick={handleWishlistToggle}
              >
                <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
              </Button>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          {product.category && (
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">
              {product.category.name}
            </p>
          )}

          {/* Product Name */}
          <h3 className="font-semibold text-navy-900 mb-2 line-clamp-2 group-hover:text-pink-600 transition-colors">
            {product.name}
          </h3>

          {/* Rating */}
          {averageRating > 0 && (
            <div className="flex items-center mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={`${
                      i < Math.floor(averageRating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-1">
                ({reviewCount})
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-navy-900">
                ${product.price}
              </span>
              {product.compare_price && (
                <span className="text-sm text-gray-500 line-through">
                  ${product.compare_price}
                </span>
              )}
            </div>
          </div>

          {/* Short Description */}
          {product.short_description && (
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {product.short_description}
            </p>
          )}
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="px-4 pb-4">
        <Button
          onClick={handleAddToCart}
          disabled={product.stock_quantity === 0}
          className="w-full btn-flower"
        >
          <ShoppingCart size={16} className="mr-2" />
          {product.stock_quantity === 0 
            ? t('products.outOfStock')
            : t('products.addToCart')
          }
        </Button>
      </div>
    </div>
  )
}

export default ProductCard

