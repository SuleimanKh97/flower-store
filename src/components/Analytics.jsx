import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { 
  trackPageView, 
  trackUserAction, 
  getSessionId,
  supabase 
} from '../lib/supabase'

const Analytics = () => {
  const location = useLocation()
  const pageStartTime = useRef(Date.now())
  const lastPage = useRef(null)
  const scrollDepth = useRef(0)
  const maxScrollDepth = useRef(0)
  const interactionCount = useRef(0)

  // Track page views and time spent
  useEffect(() => {
    const currentTime = Date.now()
    
    // Track time spent on previous page
    if (lastPage.current && pageStartTime.current) {
      const timeSpent = Math.round((currentTime - pageStartTime.current) / 1000)
      trackPageView(lastPage.current, timeSpent)
    }

    // Track new page view
    trackPageView(location.pathname)
    
    // Reset tracking variables
    pageStartTime.current = currentTime
    lastPage.current = location.pathname
    scrollDepth.current = 0
    maxScrollDepth.current = 0
    interactionCount.current = 0

    // Track page metadata
    trackUserAction('page_metadata', {
      page: location.pathname,
      title: document.title,
      referrer: document.referrer,
      user_agent: navigator.userAgent,
      viewport_width: window.innerWidth,
      viewport_height: window.innerHeight,
      screen_width: window.screen.width,
      screen_height: window.screen.height,
      device_pixel_ratio: window.devicePixelRatio,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      platform: navigator.platform,
      cookie_enabled: navigator.cookieEnabled,
      online: navigator.onLine
    })

  }, [location.pathname])

  // Track scroll depth
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight
      const currentScrollDepth = Math.round((scrollTop / documentHeight) * 100)
      
      scrollDepth.current = currentScrollDepth
      
      if (currentScrollDepth > maxScrollDepth.current) {
        maxScrollDepth.current = currentScrollDepth
        
        // Track scroll milestones
        if (currentScrollDepth >= 25 && maxScrollDepth.current < 25) {
          trackUserAction('scroll_depth', { depth: 25, page: location.pathname })
        } else if (currentScrollDepth >= 50 && maxScrollDepth.current < 50) {
          trackUserAction('scroll_depth', { depth: 50, page: location.pathname })
        } else if (currentScrollDepth >= 75 && maxScrollDepth.current < 75) {
          trackUserAction('scroll_depth', { depth: 75, page: location.pathname })
        } else if (currentScrollDepth >= 90 && maxScrollDepth.current < 90) {
          trackUserAction('scroll_depth', { depth: 90, page: location.pathname })
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  // Track mouse movements and clicks
  useEffect(() => {
    const handleMouseMove = (e) => {
      // Sample mouse movements (track every 10th movement to avoid spam)
      if (Math.random() < 0.1) {
        trackUserAction('mouse_movement', {
          x: e.clientX,
          y: e.clientY,
          page: location.pathname,
          timestamp: Date.now()
        })
      }
    }

    const handleClick = (e) => {
      interactionCount.current++
      
      const target = e.target
      const tagName = target.tagName.toLowerCase()
      const className = target.className
      const id = target.id
      const text = target.textContent?.slice(0, 100) // Limit text length
      
      trackUserAction('click_interaction', {
        element_tag: tagName,
        element_class: className,
        element_id: id,
        element_text: text,
        x: e.clientX,
        y: e.clientY,
        page: location.pathname,
        interaction_count: interactionCount.current
      })
    }

    const handleKeyPress = (e) => {
      trackUserAction('key_press', {
        key: e.key,
        code: e.code,
        page: location.pathname,
        target_tag: e.target.tagName.toLowerCase(),
        target_type: e.target.type
      })
    }

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('click', handleClick, { passive: true })
    document.addEventListener('keypress', handleKeyPress, { passive: true })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('click', handleClick)
      document.removeEventListener('keypress', handleKeyPress)
    }
  }, [location.pathname])

  // Track form interactions
  useEffect(() => {
    const handleFormFocus = (e) => {
      if (e.target.tagName.toLowerCase() === 'input' || e.target.tagName.toLowerCase() === 'textarea') {
        trackUserAction('form_field_focus', {
          field_name: e.target.name,
          field_type: e.target.type,
          field_id: e.target.id,
          page: location.pathname
        })
      }
    }

    const handleFormBlur = (e) => {
      if (e.target.tagName.toLowerCase() === 'input' || e.target.tagName.toLowerCase() === 'textarea') {
        trackUserAction('form_field_blur', {
          field_name: e.target.name,
          field_type: e.target.type,
          field_id: e.target.id,
          field_value_length: e.target.value?.length || 0,
          page: location.pathname
        })
      }
    }

    const handleFormSubmit = (e) => {
      const form = e.target
      const formData = new FormData(form)
      const fields = {}
      
      for (let [key, value] of formData.entries()) {
        fields[key] = typeof value === 'string' ? value.length : 'file'
      }

      trackUserAction('form_submit', {
        form_id: form.id,
        form_class: form.className,
        fields: fields,
        page: location.pathname
      })
    }

    document.addEventListener('focusin', handleFormFocus, { passive: true })
    document.addEventListener('focusout', handleFormBlur, { passive: true })
    document.addEventListener('submit', handleFormSubmit, { passive: true })

    return () => {
      document.removeEventListener('focusin', handleFormFocus)
      document.removeEventListener('focusout', handleFormBlur)
      document.removeEventListener('submit', handleFormSubmit)
    }
  }, [location.pathname])

  // Track page visibility changes
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Page became hidden
        const timeSpent = Math.round((Date.now() - pageStartTime.current) / 1000)
        trackUserAction('page_hidden', {
          page: location.pathname,
          time_spent: timeSpent,
          scroll_depth: maxScrollDepth.current,
          interaction_count: interactionCount.current
        })
      } else {
        // Page became visible
        pageStartTime.current = Date.now()
        trackUserAction('page_visible', {
          page: location.pathname
        })
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [location.pathname])

  // Track window resize
  useEffect(() => {
    const handleResize = () => {
      trackUserAction('window_resize', {
        width: window.innerWidth,
        height: window.innerHeight,
        page: location.pathname
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [location.pathname])

  // Track page unload
  useEffect(() => {
    const handleBeforeUnload = () => {
      const timeSpent = Math.round((Date.now() - pageStartTime.current) / 1000)
      
      // Use sendBeacon for reliable tracking on page unload
      const data = {
        event_type: 'page_unload',
        page: location.pathname,
        time_spent: timeSpent,
        scroll_depth: maxScrollDepth.current,
        interaction_count: interactionCount.current,
        session_id: getSessionId(),
        timestamp: new Date().toISOString()
      }

      if (navigator.sendBeacon) {
        navigator.sendBeacon('/api/analytics', JSON.stringify(data))
      } else {
        // Fallback for browsers that don't support sendBeacon
        trackUserAction('page_unload', {
          page: location.pathname,
          time_spent: timeSpent,
          scroll_depth: maxScrollDepth.current,
          interaction_count: interactionCount.current
        })
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [location.pathname])

  // Track performance metrics
  useEffect(() => {
    // Track page load performance
    if (window.performance && window.performance.timing) {
      const timing = window.performance.timing
      const loadTime = timing.loadEventEnd - timing.navigationStart
      const domContentLoaded = timing.domContentLoadedEventEnd - timing.navigationStart
      const firstPaint = timing.responseStart - timing.navigationStart

      trackUserAction('performance_metrics', {
        page: location.pathname,
        load_time: loadTime,
        dom_content_loaded: domContentLoaded,
        first_paint: firstPaint,
        dns_lookup: timing.domainLookupEnd - timing.domainLookupStart,
        tcp_connect: timing.connectEnd - timing.connectStart,
        server_response: timing.responseEnd - timing.requestStart
      })
    }

    // Track Core Web Vitals if available
    if ('web-vital' in window) {
      // This would require importing web-vitals library
      // For now, we'll track basic performance metrics
    }
  }, [location.pathname])

  // Track device and browser information
  useEffect(() => {
    const getDeviceInfo = () => {
      const ua = navigator.userAgent
      let deviceType = 'desktop'
      
      if (/tablet|ipad|playbook|silk/i.test(ua)) {
        deviceType = 'tablet'
      } else if (/mobile|iphone|ipod|android|blackberry|opera|mini|windows\sce|palm|smartphone|iemobile/i.test(ua)) {
        deviceType = 'mobile'
      }

      return {
        device_type: deviceType,
        user_agent: ua,
        platform: navigator.platform,
        language: navigator.language,
        languages: navigator.languages,
        cookie_enabled: navigator.cookieEnabled,
        do_not_track: navigator.doNotTrack,
        online: navigator.onLine,
        screen_width: window.screen.width,
        screen_height: window.screen.height,
        screen_color_depth: window.screen.colorDepth,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        timezone_offset: new Date().getTimezoneOffset()
      }
    }

    trackUserAction('device_info', {
      page: location.pathname,
      ...getDeviceInfo()
    })
  }, []) // Only run once on mount

  // This component doesn't render anything
  return null
}

export default Analytics

