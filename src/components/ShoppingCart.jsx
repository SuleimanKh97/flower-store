import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '../store/cartStore'
import { trackUserAction } from '../lib/supabase'

const ShoppingCart = () => {
  const { t } = useTranslation()
  const { 
    items, 
    isOpen, 
    closeCart, 
    updateQuantity, 
    removeItem, 
    getTotal, 
    getItemsCount 
  } = useCartStore()

  const total = getTotal()
  const itemsCount = getItemsCount()

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity)
    trackUserAction('cart_quantity_change', {
      product_id: productId,
      new_quantity: newQuantity
    })
  }

  const handleRemoveItem = (productId, productName) => {
    removeItem(productId)
    trackUserAction('cart_item_remove', {
      product_id: productId,
      product_name: productName
    })
  }

  const handleCheckout = () => {
    trackUserAction('checkout_start', {
      items_count: itemsCount,
      total_amount: total
    })
    closeCart()
  }

  const handleContinueShopping = () => {
    trackUserAction('continue_shopping_from_cart')
    closeCart()
  }

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={closeCart}
      />
      
      {/* Cart Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-navy-900">
            {t('cart.title')} ({itemsCount})
          </h2>
          <button
            onClick={closeCart}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Content */}
        <div className="flex flex-col h-full">
          {items.length === 0 ? (
            /* Empty Cart */
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
              <ShoppingBag size={64} className="text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {t('cart.empty')}
              </h3>
              <p className="text-gray-500 mb-6">
                Add some beautiful flowers to your cart
              </p>
              <Button
                onClick={handleContinueShopping}
                className="btn-flower"
              >
                {t('cart.continueShopping')}
              </Button>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                    {/* Product Image */}
                    <div className="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.image_url || '/placeholder-flower.jpg'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-navy-900 truncate">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-500">
                        ${item.price} each
                      </p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2 mt-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={12} />
                        </button>
                        
                        <span className="w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>

                    {/* Price & Remove */}
                    <div className="text-right">
                      <p className="font-semibold text-navy-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => handleRemoveItem(item.id, item.name)}
                        className="text-red-500 hover:text-red-700 transition-colors mt-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="border-t border-gray-200 p-4 space-y-4">
                {/* Subtotal */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">{t('cart.subtotal')}</span>
                  <span className="font-semibold text-navy-900">
                    ${total.toFixed(2)}
                  </span>
                </div>

                {/* Shipping Notice */}
                <div className="text-sm text-gray-500 text-center">
                  {total >= 50 ? (
                    <span className="text-green-600 font-medium">
                      🎉 Free shipping included!
                    </span>
                  ) : (
                    <span>
                      Add ${(50 - total).toFixed(2)} more for free shipping
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-2">
                  <Link to="/checkout" onClick={handleCheckout}>
                    <Button className="w-full btn-flower">
                      {t('cart.checkout')} - ${total.toFixed(2)}
                    </Button>
                  </Link>
                  
                  <Link to="/cart" onClick={closeCart}>
                    <Button variant="outline" className="w-full">
                      View Full Cart
                    </Button>
                  </Link>
                  
                  <Button
                    variant="ghost"
                    onClick={handleContinueShopping}
                    className="w-full text-navy-700 hover:text-pink-500"
                  >
                    {t('cart.continueShopping')}
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default ShoppingCart

