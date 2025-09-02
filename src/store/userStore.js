import { create } from 'zustand'
import { supabase, trackUserAction } from '../lib/supabase'

export const useUserStore = create((set, get) => ({
  user: null,
  loading: true,
  
  initialize: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      set({ user: session?.user || null, loading: false })
      
      // Listen for auth changes
      supabase.auth.onAuthStateChange((event, session) => {
        set({ user: session?.user || null })
        
        if (event === 'SIGNED_IN') {
          trackUserAction('sign_in', { user_id: session?.user?.id })
        } else if (event === 'SIGNED_OUT') {
          trackUserAction('sign_out')
        }
      })
    } catch (error) {
      console.error('Error initializing user:', error)
      set({ loading: false })
    }
  },
  
  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      
      if (error) throw error
      
      trackUserAction('sign_in_attempt', { email, success: true })
      return { success: true, data }
    } catch (error) {
      trackUserAction('sign_in_attempt', { email, success: false, error: error.message })
      return { success: false, error: error.message }
    }
  },
  
  signUp: async (email, password, userData = {}) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData
        }
      })
      
      if (error) throw error
      
      trackUserAction('sign_up_attempt', { email, success: true })
      return { success: true, data }
    } catch (error) {
      trackUserAction('sign_up_attempt', { email, success: false, error: error.message })
      return { success: false, error: error.message }
    }
  },
  
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      set({ user: null })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },
  
  updateProfile: async (updates) => {
    try {
      const { data, error } = await supabase.auth.updateUser({
        data: updates
      })
      
      if (error) throw error
      
      trackUserAction('update_profile', { updates: Object.keys(updates) })
      return { success: true, data }
    } catch (error) {
      return { success: false, error: error.message }
    }
  },
  
  resetPassword: async (email) => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email)
      if (error) throw error
      
      trackUserAction('password_reset_request', { email })
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }
}))

