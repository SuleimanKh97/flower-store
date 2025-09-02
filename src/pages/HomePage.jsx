import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { 
  ArrowRight, 
  Star, 
  Truck, 
  Shield, 
  Clock, 
  Heart,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import ProductCard from '../components/ProductCard'
import { trackUserAction } from '../lib/supabase'

const HomePage = () => {
  const { t } = useTranslation()
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [testimonials, setTestimonials] = useState([])
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  // Mock data - in real app, this would come from Supabase
  useEffect(() => {
    // Mock featured products
    setFeaturedProducts([
      {
        id: '1',
        name: 'Classic Red Rose Bouquet',
        slug: 'classic-red-rose-bouquet',
        price: 45.00,
        compare_price: 60.00,
        image_url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600',
        short_description: 'Beautiful bouquet of 12 fresh red roses',
        is_featured: true,
        stock_quantity: 25,
        average_rating: 4.8,
        review_count: 124
      },
      {
        id: '2',
        name: 'Spring Tulip Mix',
        slug: 'spring-tulip-mix',
        price: 32.00,
        compare_price: 42.00,
        image_url: 'https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=600',
        short_description: 'Colorful mix of fresh spring tulips',
        is_featured: true,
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
        is_featured: true,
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
        is_featured: true,
        stock_quantity: 28,
        average_rating: 4.7,
        review_count: 156
      }
    ])

    // Mock categories
    setCategories([
      {
        id: '1',
        name: 'Roses',
        slug: 'roses',
        image_url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400',
        product_count: 45
      },
      {
        id: '2',
        name: 'Tulips',
        slug: 'tulips',
        image_url: 'https://images.unsplash.com/photo-1520637736862-4d197d17c90a?w=400',
        product_count: 32
      },
      {
        id: '3',
        name: 'Lilies',
        slug: 'lilies',
        image_url: 'https://images.unsplash.com/photo-1524386416438-98b9b2d4b433?w=400',
        product_count: 28
      },
      {
        id: '4',
        name: 'Orchids',
        slug: 'orchids',
        image_url: 'https://images.unsplash.com/photo-1452827073306-6e6e661baf57?w=400',
        product_count: 18
      },
      {
        id: '5',
        name: 'Sunflowers',
        slug: 'sunflowers',
        image_url: 'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=400',
        product_count: 22
      },
      {
        id: '6',
        name: 'Bouquets',
        slug: 'bouquets',
        image_url: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400',
        product_count: 67
      }
    ])

    // Mock testimonials
    setTestimonials([
      {
        id: '1',
        name: 'Sarah Johnson',
        rating: 5,
        comment: 'Absolutely beautiful flowers! The delivery was on time and the bouquet exceeded my expectations. Will definitely order again.',
        location: 'New York, NY'
      },
      {
        id: '2',
        name: 'Michael Chen',
        rating: 5,
        comment: 'Perfect for my anniversary. My wife loved the roses and the presentation was stunning. Great customer service too!',
        location: 'Los Angeles, CA'
      },
      {
        id: '3',
        name: 'Emily Davis',
        rating: 5,
        comment: 'Fresh, beautiful flowers that lasted for weeks. The orchid I ordered is still blooming! Highly recommend this store.',
        location: 'Chicago, IL'
      }
    ])
  }, [])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonials.length])

  const handleHeroAction = () => {
    trackUserAction('hero_cta_click', { action: 'shop_now' })
  }

  const handleCategoryClick = (category) => {
    trackUserAction('category_click_homepage', { 
      category_id: category.id,
      category_name: category.name 
    })
  }

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    trackUserAction('testimonial_navigation', { direction: 'next' })
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    trackUserAction('testimonial_navigation', { direction: 'prev' })
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8 fade-in">
              <div>
                <Badge className="bg-pink-100 text-pink-700 mb-4">
                  ✨ Fresh Flowers Daily
                </Badge>
                <h1 className="heading-1 mb-6">
                  {t('hero.title')}
                </h1>
                <p className="body-large mb-8 text-gray-600">
                  {t('hero.subtitle')}
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Truck className="text-pink-600" size={24} />
                  </div>
                  <p className="text-sm font-medium text-navy-700">{t('hero.features.delivery')}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Heart className="text-pink-600" size={24} />
                  </div>
                  <p className="text-sm font-medium text-navy-700">{t('hero.features.fresh')}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Star className="text-pink-600" size={24} />
                  </div>
                  <p className="text-sm font-medium text-navy-700">{t('hero.features.quality')}</p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products" onClick={handleHeroAction}>
                  <Button className="btn-flower group">
                    {t('hero.cta')}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </Button>
                </Link>
                <Link to="/categories">
                  <Button variant="outline" className="border-navy-300 text-navy-700 hover:bg-navy-50">
                    Browse Categories
                  </Button>
                </Link>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative slide-up">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800"
                  alt="Beautiful flower bouquet"
                  className="w-full h-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="text-yellow-400 fill-current" size={16} />
                      ))}
                    </div>
                    <span className="text-sm font-medium">4.9/5 Rating</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">From 1,200+ reviews</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-pink-200 rounded-full opacity-50"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-gold-200 rounded-full opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">{t('products.title')}</h2>
            <p className="body-text text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of the finest flowers, carefully chosen for their beauty and freshness.
            </p>
          </div>

          <div className="product-grid mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/products">
              <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50">
                {t('products.viewAll')}
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-2 mb-4">Shop by Category</h2>
            <p className="body-text text-gray-600 max-w-2xl mx-auto">
              Explore our diverse collection of flowers, each category carefully curated for different occasions and preferences.
            </p>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/categories/${category.slug}`}
                onClick={() => handleCategoryClick(category)}
                className="group block"
              >
                <div className="feature-card text-center">
                  <div className="relative overflow-hidden rounded-lg mb-4 aspect-square">
                    <img
                      src={category.image_url}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2 group-hover:text-pink-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {category.product_count} products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-navy-900 text-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('testimonials.title')}</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              {t('testimonials.subtitle')}
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="testimonial-card bg-white text-navy-900 text-center">
              <div className="flex justify-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              
              <blockquote className="text-lg mb-6 italic">
                "{testimonials[currentTestimonial]?.comment}"
              </blockquote>
              
              <div>
                <p className="font-semibold text-navy-900">
                  {testimonials[currentTestimonial]?.name}
                </p>
                <p className="text-sm text-gray-500">
                  {testimonials[currentTestimonial]?.location}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 bg-white text-navy-900 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 bg-white text-navy-900 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <ChevronRight size={20} />
            </button>

            {/* Dots */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonial ? 'bg-pink-500' : 'bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding bg-pink-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="heading-3 mb-4">{t('footer.newsletter.title')}</h2>
            <p className="body-text text-gray-600 mb-8">
              {t('footer.newsletter.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t('footer.newsletter.placeholder')}
                className="form-input flex-1"
              />
              <Button className="btn-flower">
                {t('footer.newsletter.subscribe')}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

