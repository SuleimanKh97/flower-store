import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  Heart, 
  ShoppingCart, 
  Star, 
  ChevronLeft, 
  ChevronRight,
  Truck,
  Shield,
  RefreshCw,
  Check,
  Minus,
  Plus,
  Share2,
  MessageCircle,
  Eye,
  Package,
  Calendar,
  MapPin
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/store/cartStore'
import { trackEvent } from '@/lib/supabase'

const ProductDetailPage = () => {
  const { slug } = useParams()
  const { t } = useTranslation()
  const { addItem } = useCartStore()
  
  // State management
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('description')

  // Mock product data - in real app, this would come from API
  const mockProduct = {
    id: '650e8400-e29b-41d4-a716-446655440001',
    name: 'Classic Red Rose Bouquet',
    slug: 'classic-red-rose-bouquet',
    description: 'A stunning bouquet of 12 fresh red roses, perfect for expressing love and passion. Each rose is carefully selected for its beauty and freshness, wrapped in elegant paper with a satin ribbon. These premium roses are sourced from the finest growers and are guaranteed to last longer than standard roses.',
    shortDescription: 'Beautiful bouquet of 12 fresh red roses',
    price: 45.00,
    comparePrice: 60.00,
    sku: 'RRB-001',
    stockQuantity: 25,
    category: 'Red Roses',
    images: [
      'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800',
      'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800',
      'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=800',
      'https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=800'
    ],
    tags: ['roses', 'red', 'bouquet', 'love', 'romance'],
    isFeatured: true,
    isActive: true,
    variants: [
      { id: '1', name: '6 Roses', price: 28.00, comparePrice: 35.00, stock: 30 },
      { id: '2', name: '12 Roses', price: 45.00, comparePrice: 60.00, stock: 25 },
      { id: '3', name: '18 Roses', price: 65.00, comparePrice: 85.00, stock: 15 }
    ],
    reviews: [
      {
        id: '1',
        user: 'Sarah M.',
        rating: 5,
        date: '2024-01-15',
        comment: 'Absolutely beautiful roses! They arrived fresh and lasted for over a week. Perfect for my anniversary!'
      },
      {
        id: '2',
        user: 'Michael R.',
        rating: 5,
        date: '2024-01-10',
        comment: 'Excellent quality and fast delivery. My wife loved them!'
      },
      {
        id: '3',
        user: 'Emma L.',
        rating: 4,
        date: '2024-01-08',
        comment: 'Very nice roses, good value for money. Would recommend!'
      }
    ],
    specifications: {
      'Flower Type': 'Red Roses',
      'Quantity': '12 stems',
      'Vase Included': 'No',
      'Care Instructions': 'Trim stems, change water daily',
      'Expected Lifespan': '7-10 days',
      'Delivery': 'Same day available'
    }
  }

  // Related products
  const relatedProducts = [
    {
      id: '2',
      name: 'Premium Red Roses (24 pieces)',
      slug: 'premium-red-roses-24',
      price: 85.00,
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400',
      category: 'Red Roses'
    },
    {
      id: '3',
      name: 'Pure White Rose Bouquet',
      slug: 'pure-white-rose-bouquet',
      price: 42.00,
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400',
      category: 'White Roses'
    },
    {
      id: '4',
      name: 'Romantic Pink Rose Arrangement',
      slug: 'romantic-pink-rose-arrangement',
      price: 38.00,
      image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400',
      category: 'Pink Roses'
    }
  ]

  useEffect(() => {
    // Simulate API call
    const fetchProduct = async () => {
      setIsLoading(true)
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500))
      setProduct(mockProduct)
      setSelectedVariant(mockProduct.variants[1]) // Default to 12 roses
      setIsLoading(false)
      
      // Track product view
      trackEvent('product_view', {
        product_id: mockProduct.id,
        product_name: mockProduct.name,
        product_category: mockProduct.category
      })
    }

    fetchProduct()
  }, [slug])

  const handleAddToCart = () => {
    if (!selectedVariant) return
    
    const productToAdd = {
      ...product,
      price: selectedVariant.price,
      variant: selectedVariant.name,
      variantId: selectedVariant.id
    }
    
    addItem(productToAdd, quantity)
    
    // Track add to cart
    trackEvent('add_to_cart', {
      product_id: product.id,
      product_name: product.name,
      variant: selectedVariant.name,
      quantity,
      price: selectedVariant.price
    })
  }

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    trackEvent('wishlist_toggle', {
      product_id: product.id,
      product_name: product.name,
      action: isWishlisted ? 'remove' : 'add'
    })
  }

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % product.images.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const getDiscountPercentage = () => {
    if (!selectedVariant || !selectedVariant.comparePrice) return 0
    return Math.round(((selectedVariant.comparePrice - selectedVariant.price) / selectedVariant.comparePrice) * 100)
  }

  if (isLoading) {
    return (
      <div className="container-custom section-padding">
        <div className="animate-pulse">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-gray-200 h-96 rounded-lg"></div>
            <div className="space-y-4">
              <div className="bg-gray-200 h-8 rounded w-3/4"></div>
              <div className="bg-gray-200 h-6 rounded w-1/2"></div>
              <div className="bg-gray-200 h-4 rounded w-full"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container-custom section-padding">
        <div className="text-center">
          <h1 className="heading-2 mb-4">Product Not Found</h1>
          <p className="body-text text-gray-600 mb-8">
            The product you're looking for doesn't exist.
          </p>
          <Link to="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container-custom section-padding">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
        <Link to="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="h-4 w-4" />
        <Link to="/products" className="hover:text-primary">Products</Link>
        <ChevronRight className="h-4 w-4" />
        <Link to={`/categories/${product.category.toLowerCase().replace(' ', '-')}`} className="hover:text-primary">
          {product.category}
        </Link>
        <ChevronRight className="h-4 w-4" />
        <span className="text-gray-900">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Navigation arrows */}
            {product.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-colors"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Image counter */}
            <div className="absolute bottom-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-sm">
              {selectedImage + 1} / {product.images.length}
            </div>
          </div>

          {/* Thumbnail images */}
          {product.images.length > 1 && (
            <div className="flex space-x-2 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-primary' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Product header */}
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <Badge variant="secondary" className="text-xs">
                {product.category}
              </Badge>
              {product.isFeatured && (
                <Badge variant="default" className="text-xs bg-gradient-to-r from-pink-500 to-rose-500">
                  Featured
                </Badge>
              )}
            </div>
            
            <h1 className="heading-2 mb-2">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-4 w-4 ${
                      star <= 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm text-gray-600">(4.8 • {product.reviews.length} reviews)</span>
              </div>
            </div>

            <p className="text-gray-600">{product.shortDescription}</p>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-primary">
                {formatPrice(selectedVariant?.price || product.price)}
              </span>
              {selectedVariant?.comparePrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">
                    {formatPrice(selectedVariant.comparePrice)}
                  </span>
                  <Badge variant="destructive" className="text-xs">
                    {getDiscountPercentage()}% OFF
                  </Badge>
                </>
              )}
            </div>
            
            <p className="text-sm text-gray-500">
              SKU: {selectedVariant ? `${product.sku}-${selectedVariant.id}` : product.sku}
            </p>
          </div>

          {/* Variants */}
          <div className="space-y-3">
            <h3 className="font-semibold">Select Size:</h3>
            <div className="grid grid-cols-3 gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`p-3 rounded-lg border-2 text-left transition-colors ${
                    selectedVariant?.id === variant.id
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium">{variant.name}</div>
                  <div className="text-sm text-gray-600">
                    {formatPrice(variant.price)}
                  </div>
                  <div className="text-xs text-gray-500">
                    {variant.stock} in stock
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="space-y-3">
            <h3 className="font-semibold">Quantity:</h3>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                <Minus className="h-4 w-4" />
              </Button>
              
              <span className="w-16 text-center font-medium">{quantity}</span>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(quantity + 1)}
                disabled={quantity >= (selectedVariant?.stock || product.stockQuantity)}
              >
                <Plus className="h-4 w-4" />
              </Button>
              
              <span className="text-sm text-gray-500">
                {selectedVariant?.stock || product.stockQuantity} available
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex space-x-3">
            <Button
              onClick={handleAddToCart}
              disabled={!selectedVariant}
              className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600"
            >
              <ShoppingCart className="h-4 w-4 mr-2" />
              Add to Cart
            </Button>
            
            <Button
              variant="outline"
              onClick={handleWishlist}
              className={`${isWishlisted ? 'text-red-500 border-red-500' : ''}`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
            </Button>
            
            <Button variant="outline">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="flex items-center space-x-2 text-sm">
              <Truck className="h-4 w-4 text-green-500" />
              <span>Free delivery</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Shield className="h-4 w-4 text-blue-500" />
              <span>Quality guarantee</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <RefreshCw className="h-4 w-4 text-orange-500" />
              <span>Easy returns</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <Check className="h-4 w-4 text-green-500" />
              <span>Fresh flowers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product tabs */}
      <div className="mb-12">
        <div className="border-b">
          <nav className="flex space-x-8">
            {[
              { id: 'description', label: 'Description' },
              { id: 'specifications', label: 'Specifications' },
              { id: 'reviews', label: 'Reviews' },
              { id: 'shipping', label: 'Shipping & Returns' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="py-8">
          {activeTab === 'description' && (
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          )}

          {activeTab === 'specifications' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                  <span className="font-medium text-gray-700">{key}</span>
                  <span className="text-gray-600">{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Customer Reviews</h3>
                <Button variant="outline" size="sm">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Write a Review
                </Button>
              </div>
              
              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{review.user}</span>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-gray-500">{review.date}</span>
                      </div>
                      <p className="text-gray-700">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <h4 className="flex items-center font-semibold">
                      <Truck className="h-5 w-5 mr-2 text-green-500" />
                      Delivery Information
                    </h4>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Same day delivery available</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Free delivery within 20 miles</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Package className="h-4 w-4 text-gray-500" />
                      <span className="text-sm">Carefully packaged for freshness</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h4 className="flex items-center font-semibold">
                      <RefreshCw className="h-5 w-5 mr-2 text-blue-500" />
                      Return Policy
                    </h4>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm">7-day freshness guarantee</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Free replacement for damaged items</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Check className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Contact us within 24 hours</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      <div className="mb-12">
        <h2 className="heading-3 mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <Card key={relatedProduct.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={relatedProduct.image}
                    alt={relatedProduct.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="font-medium mb-2 group-hover:text-primary transition-colors">
                  <Link to={`/product/${relatedProduct.slug}`}>
                    {relatedProduct.name}
                  </Link>
                </h3>
                <p className="text-sm text-gray-600 mb-2">{relatedProduct.category}</p>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">
                    {formatPrice(relatedProduct.price)}
                  </span>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage

