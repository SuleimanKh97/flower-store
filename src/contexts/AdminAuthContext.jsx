import React, { createContext, useContext, useState, useEffect } from 'react'
import { authService } from '../services/authService'

const AdminAuthContext = createContext()

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext)
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider')
  }
  return context
}

export const AdminAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState(null)

  // Initialize auth state
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const currentUser = await authService.getCurrentUser()
        const currentSession = await authService.getCurrentSession()
        const adminStatus = await authService.isAdmin()

        setUser(currentUser)
        setSession(currentSession)
        setIsAdmin(adminStatus)
      } catch (error) {
        console.error('Auth initialization error:', error)
        setUser(null)
        setSession(null)
        setIsAdmin(false)
      } finally {
        setLoading(false)
      }
    }

    initializeAuth()

    // Listen for auth state changes
    const { data: { subscription } } = authService.onAuthStateChange(async (event, session) => {
      console.log('Auth state changed:', event, session)
      
      if (event === 'SIGNED_IN' && session) {
        // Check admin status directly from user data
        const adminStatus = session.user?.user_metadata?.role === 'admin' || session.user?.email?.endsWith('@admin.com')
        console.log('Admin check on auth change:', {
          user: session.user?.email,
          metadata: session.user?.user_metadata,
          adminStatus
        })
        
        setUser(session.user)
        setSession(session)
        setIsAdmin(adminStatus)
        setLoading(false)
      } else if (event === 'SIGNED_OUT') {
        setUser(null)
        setSession(null)
        setIsAdmin(false)
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email, password) => {
    try {
      const { user: newUser, session: newSession } = await authService.signIn(email, password)
      
      // Check admin status directly from user data
      const adminStatus = newUser?.user_metadata?.role === 'admin' || newUser?.email?.endsWith('@admin.com')
      console.log('Admin check on sign in:', {
        user: newUser?.email,
        metadata: newUser?.user_metadata,
        adminStatus
      })
      
      setUser(newUser)
      setSession(newSession)
      setIsAdmin(adminStatus)
      
      return { user: newUser, session: newSession }
    } catch (error) {
      throw error
    }
  }

  const signOut = async () => {
    try {
      await authService.signOut()
      setUser(null)
      setSession(null)
      setIsAdmin(false)
    } catch (error) {
      console.error('Sign out error:', error)
      throw error
    }
  }

  const signUp = async (email, password, userData) => {
    try {
      const { user: newUser, session: newSession } = await authService.signUp(email, password, userData)
      const adminStatus = await authService.isAdmin()
      
      setUser(newUser)
      setSession(newSession)
      setIsAdmin(adminStatus)
      
      return { user: newUser, session: newSession }
    } catch (error) {
      throw error
    }
  }

  const value = {
    user,
    session,
    isAdmin,
    loading,
    signIn,
    signOut,
    signUp,
    isAuthenticated: !!user && isAdmin
  }

  // Debug logging
  console.log('AdminAuthContext state:', {
    user: user?.email,
    isAdmin,
    loading,
    isAuthenticated: !!user && isAdmin
  })

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  )
}
