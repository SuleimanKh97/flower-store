import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  }
})

// Analytics helper functions - Temporarily disabled to prevent 400 errors
export const trackEvent = async (eventType, eventData) => {
  try {
    // TODO: Re-enable when analytics_events table is properly set up
    // const { data: { user } } = await supabase.auth.getUser()
    
    // await supabase
    //   .from('analytics_events')
    //   .insert({
    //     user_id: user?.id || null,
    //     session_id: getSessionId(),
    //     event_type: eventType,
    //     event_data: eventData,
    //     timestamp: new Date().toISOString(),
    //     user_agent: navigator.userAgent,
    //     url: window.location.href,
    //     referrer: document.referrer
    //   })
    
    // For now, just log the event for debugging
    console.log('Analytics Event:', { eventType, eventData })
  } catch (error) {
    console.error('Error tracking event:', error)
  }
}

export const trackPageView = async (page, timeSpent = null) => {
  await trackEvent('page_view', {
    page,
    time_spent: timeSpent,
    viewport_width: window.innerWidth,
    viewport_height: window.innerHeight
  })
}

export const trackProductView = async (productId, timeSpent = 0) => {
  await trackEvent('product_view', {
    product_id: productId,
    time_spent: timeSpent
  })
}

export const trackUserAction = async (action, data = {}) => {
  await trackEvent('user_action', {
    action,
    ...data
  })
}

// Session management
let sessionId = null

export const getSessionId = () => {
  if (!sessionId) {
    sessionId = localStorage.getItem('session_id') || generateSessionId()
    localStorage.setItem('session_id', sessionId)
  }
  return sessionId
}

const generateSessionId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

