import { useState, useCallback, useEffect } from 'react'
import { STORAGE_KEYS, MAX_MESSAGES, isDev } from '../utils/constants'
import { generateId } from '../utils/helpers'

export const useConversation = (sessionId, conversationId, updateConversationId, difyAdapter) => {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [leadTrigger, setLeadTrigger] = useState(false)

  // Load messages from localStorage on mount
  useEffect(() => {
    if (!sessionId) return

    try {
      const storedMessages = localStorage.getItem(STORAGE_KEYS.MESSAGES)
      if (storedMessages) {
        const parsed = JSON.parse(storedMessages)
        // Validate it's an array
        if (Array.isArray(parsed)) {
          const trimmed = parsed.slice(-MAX_MESSAGES)
          setMessages(trimmed)
          if (isDev && trimmed.length > 0) {
            console.log('[Nerd Chat] Loaded', trimmed.length, 'messages from storage')
          }
        }
      }
    } catch (e) {
      if (isDev) {
        console.warn('[Nerd Chat] Failed to parse stored messages')
      }
      // Clear corrupted data
      try {
        localStorage.removeItem(STORAGE_KEYS.MESSAGES)
      } catch (err) {
        // Ignore
      }
    }
  }, [sessionId, isDev])

  // Persist messages to localStorage (capped at MAX_MESSAGES)
  useEffect(() => {
    if (messages.length === 0) return

    try {
      const messagesToStore = messages.slice(-MAX_MESSAGES)
      localStorage.setItem(STORAGE_KEYS.MESSAGES, JSON.stringify(messagesToStore))
    } catch (e) {
      if (isDev) {
        console.warn('[Nerd Chat] Failed to persist messages')
      }
    }
  }, [messages, isDev])

  // Add a message to the conversation
  const addMessage = useCallback((text, sender) => {
    const newMessage = {
      id: generateId(),
      text,
      sender,
      timestamp: Date.now()
    }
    setMessages(prev => [...prev, newMessage])
    return newMessage
  }, [])

  // Add message with quick actions
  const addMessageWithActions = useCallback((text, sender, quickActions = null) => {
    const newMessage = {
      id: generateId(),
      text,
      sender,
      timestamp: Date.now(),
      quickActions
    }
    setMessages(prev => [...prev, newMessage])
    return newMessage
  }, [])

  // Send message to Dify
  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || !sessionId) return

    setIsLoading(true)
    setError(null)

    // Add user message immediately
    addMessage(text, 'user')

    const startTime = Date.now()

    // Call adapter
    const response = await difyAdapter.sendMessage({
      text,
      conversationId,
      sessionId
    })

    // Handle error response from normalized adapter
    if (response.error) {
      setError(response.error)
      addMessage('Xin lỗi, có lỗi xảy ra. Bạn thử lại sau nhé.', 'assistant')

      setIsLoading(false)

      if (isDev) {
        console.error('[Nerd Chat] Error:', response.error)
      }

      return {
        success: false,
        error: response.error,
        isFallback: true // Show fallback UI
      }
    }

    // Update conversation ID if new
    if (response.conversationId && response.conversationId !== conversationId) {
      if (isDev) {
        console.log('[Nerd Chat] New conversationId:', response.conversationId)
      }
      updateConversationId(response.conversationId)
    }

    // Add assistant response
    addMessageWithActions(
      response.answer,
      'assistant',
      response.quickActions
    )

    // Check for lead trigger (from metadata.lead_capture)
    if (response.leadTrigger) {
      if (isDev) {
        console.log('[Nerd Chat] Lead trigger detected, showing lead card')
      }
      setLeadTrigger(true)
    }

    const responseTime = Date.now() - startTime
    setIsLoading(false)

    if (isDev) {
      console.log('[Nerd Chat] Response received in', responseTime, 'ms')
    }

    return {
      success: true,
      responseTime,
      textLength: response.answer?.length || 0,
      isFallback: false
    }
  }, [sessionId, conversationId, addMessage, addMessageWithActions, difyAdapter, updateConversationId, isDev])

  // Clear conversation
  const clearMessages = useCallback(() => {
    setMessages([])
    setError(null)
    setLeadTrigger(false)
    try {
      localStorage.removeItem(STORAGE_KEYS.MESSAGES)
      localStorage.removeItem(STORAGE_KEYS.CONVERSATION_ID)
    } catch (e) {
      // Ignore
    }
    if (isDev) {
      console.log('[Nerd Chat] Conversation cleared')
    }
  }, [isDev])

  // Dismiss lead capture card
  const dismissLeadCapture = useCallback(() => {
    setLeadTrigger(false)
  }, [])

  return {
    messages,
    isLoading,
    error,
    leadTrigger,
    sendMessage,
    clearMessages,
    dismissLeadCapture
  }
}
