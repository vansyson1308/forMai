import { useState, useEffect, useCallback } from 'react'
import { STORAGE_KEYS, TTL_MS, isDev } from '../utils/constants'
import { generateId, isSessionExpired } from '../utils/helpers'

export const useSession = () => {
  const [sessionId, setSessionId] = useState(null)
  const [conversationId, setConversationId] = useState(null)

  // Initialize session on mount
  useEffect(() => {
    try {
      const storedSessionId = localStorage.getItem(STORAGE_KEYS.SESSION_ID)
      const storedConversationId = localStorage.getItem(STORAGE_KEYS.CONVERSATION_ID)
      const storedSessionTs = localStorage.getItem(STORAGE_KEYS.SESSION_TS)

      // Check if session is expired or if no session exists
      if (!storedSessionId || isSessionExpired(parseInt(storedSessionTs))) {
        // New session
        const newSessionId = generateId()
        localStorage.setItem(STORAGE_KEYS.SESSION_ID, newSessionId)
        localStorage.setItem(STORAGE_KEYS.SESSION_TS, Date.now().toString())
        localStorage.removeItem(STORAGE_KEYS.CONVERSATION_ID)
        localStorage.removeItem(STORAGE_KEYS.MESSAGES)
        setSessionId(newSessionId)
        setConversationId(null)
      } else {
        // Restore existing session
        setSessionId(storedSessionId)
        setConversationId(storedConversationId || null)
      }
    } catch (err) {
      // localStorage unavailable - create ephemeral session
      if (isDev) {
        console.warn('[Nerd Chat] localStorage unavailable, using ephemeral session')
      }
      setSessionId(generateId())
      setConversationId(null)
    }
  }, [])

  // Update conversation ID when received from Dify
  const updateConversationId = useCallback((newConversationId) => {
    setConversationId(newConversationId)
    if (newConversationId) {
      try {
        localStorage.setItem(STORAGE_KEYS.CONVERSATION_ID, newConversationId)
      } catch (err) {
        if (isDev) {
          console.warn('[Nerd Chat] Failed to persist conversationId')
        }
      }
    }
  }, [])

  // Clear session (for testing or manual reset)
  const clearSession = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEYS.SESSION_ID)
      localStorage.removeItem(STORAGE_KEYS.CONVERSATION_ID)
      localStorage.removeItem(STORAGE_KEYS.MESSAGES)
      localStorage.removeItem(STORAGE_KEYS.SESSION_TS)
    } catch (err) {
      // Ignore
    }
    setSessionId(null)
    setConversationId(null)
  }, [])

  return {
    sessionId,
    conversationId,
    updateConversationId,
    clearSession
  }
}
