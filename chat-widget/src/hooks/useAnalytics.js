import { useCallback, useRef } from 'react'
import { STORAGE_KEYS, isDev } from '../utils/constants'

export const useAnalytics = () => {
  const openTimeRef = useRef(null)

  const getSessionId = () => {
    try {
      return localStorage.getItem(STORAGE_KEYS.SESSION_ID) || 'unknown'
    } catch (e) {
      return 'unknown'
    }
  }

  const fireEvent = useCallback((eventName, payload = {}) => {
    const event = {
      event: eventName,
      sessionId: getSessionId(),
      timestamp: Date.now(),
      ...payload
    }

    // Log to console (Phase 10A - no real analytics integration)
    if (isDev) {
      console.log('[Analytics]', event)
    }

    // TODO: Add GA4/Mixpanel here in Phase 10B
    // if (window.gtag) {
    //   window.gtag('event', eventName, payload)
    // }
  }, [])

  const trackWidgetOpen = useCallback(() => {
    openTimeRef.current = Date.now()
    fireEvent('widget_open', {
      source: window.location.href
    })
  }, [fireEvent])

  const trackWidgetClose = useCallback((messageCount) => {
    const duration = openTimeRef.current ? Date.now() - openTimeRef.current : 0
    fireEvent('widget_close', {
      duration,
      messageCount
    })
  }, [fireEvent])

  const trackMessageSent = useCallback((textLength) => {
    fireEvent('message_sent', { textLength })
  }, [fireEvent])

  // Track message received (successful response from Dify)
  const trackMessageReceived = useCallback((responseTimeMs, textLength) => {
    fireEvent('message_received', { responseTimeMs, textLength })
  }, [fireEvent])

  const trackQuickActionClicked = useCallback((action) => {
    fireEvent('quick_action_clicked', { action })
  }, [fireEvent])

  // Track fallback UI shown to user (error state rendered)
  // DIFFERENCE FROM ERROR: fallback_shown = user-facing UI, error = technical failure
  const trackFallbackShown = useCallback((fallbackType) => {
    fireEvent('fallback_shown', { fallbackType })
  }, [fireEvent])

  const trackLeadCaptured = useCallback(() => {
    fireEvent('lead_captured', {})
  }, [fireEvent])

  // Track technical error (API failure, network, parse error)
  // DIFFERENCE FROM FALLBACK: error = technical, fallback_shown = UI displayed
  const trackError = useCallback((errorType, endpoint) => {
    fireEvent('error', { errorType, endpoint })
  }, [fireEvent])

  return {
    trackWidgetOpen,
    trackWidgetClose,
    trackMessageSent,
    trackMessageReceived,
    trackQuickActionClicked,
    trackFallbackShown,
    trackLeadCaptured,
    trackError
  }
}
