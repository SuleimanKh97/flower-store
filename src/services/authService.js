import { supabase } from '../lib/supabase'

export const authService = {
  // Sign in with email and password
  async signIn(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      
      if (error) throw error
      
      return { user: data.user, session: data.session }
    } catch (error) {
      console.error('Sign in error:', error)
      throw error
    }
  },

  // Sign up new admin user
  async signUp(email, password, userData = {}) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: 'admin',
            ...userData
          }
        }
      })
      
      if (error) throw error
      
      return { user: data.user, session: data.session }
    } catch (error) {
      console.error('Sign up error:', error)
      throw error
    }
  },

  // Sign out
  async signOut() {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      // Clear any local storage
      localStorage.removeItem('admin_session')
      return true
    } catch (error) {
      console.error('Sign out error:', error)
      throw error
    }
  },

  // Get current user
  async getCurrentUser() {
    try {
      const { data: { user }, error } = await supabase.auth.getUser()
      if (error) throw error
      
      return user
    } catch (error) {
      console.error('Get current user error:', error)
      return null
    }
  },

  // Get current session
  async getCurrentSession() {
    try {
      const { data: { session }, error } = await supabase.auth.getSession()
      if (error) throw error
      
      return session
    } catch (error) {
      console.error('Get current session error:', error)
      return null
    }
  },

  // Check if user is admin
  async isAdmin() {
    try {
      const user = await this.getCurrentUser()
      if (!user) return false
      
      // Check if user has admin role
      return user.user_metadata?.role === 'admin' || user.email?.endsWith('@admin.com')
    } catch (error) {
      console.error('Check admin error:', error)
      return false
    }
  },

  // Listen to auth state changes
  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback)
  },

  // Reset password
  async resetPassword(email) {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/reset-password`
      })
      
      if (error) throw error
      
      return true
    } catch (error) {
      console.error('Reset password error:', error)
      throw error
    }
  },

  // Update password
  async updatePassword(newPassword) {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      })
      
      if (error) throw error
      
      return true
    } catch (error) {
      console.error('Update password error:', error)
      throw error
    }
  }
}
