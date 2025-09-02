import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { trackUserAction } from '../lib/supabase'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.id === product.id)
          
          let newItems
          if (existingItem) {
            newItems = state.items.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          } else {
            newItems = [...state.items, { ...product, quantity }]
          }
          
          // Track the action
          trackUserAction('add_to_cart', {
            product_id: product.id,
            product_name: product.name,
            quantity,
            total_items: newItems.reduce((sum, item) => sum + item.quantity, 0)
          })
          
          return { items: newItems }
        })
      },
      
      removeItem: (productId) => {
        set((state) => {
          const item = state.items.find(item => item.id === productId)
          const newItems = state.items.filter(item => item.id !== productId)
          
          // Track the action
          if (item) {
            trackUserAction('remove_from_cart', {
              product_id: productId,
              product_name: item.name,
              quantity_removed: item.quantity
            })
          }
          
          return { items: newItems }
        })
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        
        set((state) => {
          const newItems = state.items.map(item =>
            item.id === productId ? { ...item, quantity } : item
          )
          
          // Track the action
          const item = state.items.find(item => item.id === productId)
          if (item) {
            trackUserAction('update_cart_quantity', {
              product_id: productId,
              product_name: item.name,
              old_quantity: item.quantity,
              new_quantity: quantity
            })
          }
          
          return { items: newItems }
        })
      },
      
      clearCart: () => {
        trackUserAction('clear_cart', {
          items_count: get().items.length,
          total_value: get().getTotal()
        })
        set({ items: [] })
      },
      
      getTotal: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0)
      },
      
      getItemsCount: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0)
      },
      
      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }))
        trackUserAction('toggle_cart', { is_open: !get().isOpen })
      },
      
      openCart: () => {
        set({ isOpen: true })
        trackUserAction('open_cart')
      },
      
      closeCart: () => {
        set({ isOpen: false })
        trackUserAction('close_cart')
      }
    }),
    {
      name: 'flower-store-cart',
      partialize: (state) => ({ items: state.items })
    }
  )
)

