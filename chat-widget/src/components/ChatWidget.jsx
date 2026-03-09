import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { Header } from './Header'
import { MessageList } from './MessageList'
import { InputArea } from './InputArea'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'
import { LeadCaptureCard } from './LeadCaptureCard'
import { useSession } from '../hooks/useSession'
import { useAnalytics } from '../hooks/useAnalytics'
import { useConversation } from '../hooks/useConversation'
import { createDifyAdapter, createMockDifyAdapter } from '../adapters/difyAdapter'
import { isDev } from '../utils/constants'

const STORAGE_KEY = 'nerd_chat_collapsed'

export const ChatWidget = ({ config }) => {
  // Default: open on first load
  // After user closes, remember the collapsed state
  const [isOpen, setIsOpen] = useState(() => {
    const wasClosed = localStorage.getItem(STORAGE_KEY)
    const initialOpen = wasClosed !== 'true'
    if (isDev) {
      console.log('[Nerd Chat] Initial isOpen:', initialOpen, '(wasClosed:', wasClosed, ')')
    }
    return initialOpen
  })

  const { difyUrl, difyToken, position = 'bottom-right', brandName, welcomeMessage, quickActions } = config

  // Create adapter based on config (centralized in App via resolveConfig)
  // This component receives clean config without isMockMode
  const adapter = useMemo(() => {
    if (difyUrl && difyToken) {
      return createDifyAdapter({ difyUrl, difyToken })
    }
    return createMockDifyAdapter()
  }, [difyUrl, difyToken])

  // Hooks
  const { sessionId, conversationId, updateConversationId } = useSession()
  const analytics = useAnalytics()

  const {
    messages,
    isLoading,
    error,
    leadTrigger,
    sendMessage,
    dismissLeadCapture
  } = useConversation(sessionId, conversationId, updateConversationId, adapter)

  // Handle quick action click
  const handleQuickAction = useCallback((action) => {
    analytics.trackQuickActionClicked(action)
    sendMessage(action)
  }, [analytics, sendMessage])

  // Handle message send
  const handleSend = useCallback(async (text) => {
    analytics.trackMessageSent(text.length)
    const result = await sendMessage(text)

    if (result?.success) {
      analytics.trackMessageReceived(result.responseTime, result.textLength)
    } else if (result?.isFallback) {
      // Technical error occurred and fallback UI was shown
      analytics.trackError('api_error', '/v1/chat-messages')
      analytics.trackFallbackShown('api_error')
    }
  }, [analytics, sendMessage])

  // Handle lead capture submit
  const handleLeadSubmit = useCallback(() => {
    analytics.trackLeadCaptured()
  }, [analytics])

  // Handle widget open
  const handleOpen = useCallback(() => {
    setIsOpen(true)
    // Clear collapsed state when user reopens
    localStorage.setItem(STORAGE_KEY, 'false')
    analytics.trackWidgetOpen()
  }, [analytics])

  // Handle widget close
  const handleClose = useCallback(() => {
    setIsOpen(false)
    // Remember that user closed the widget
    localStorage.setItem(STORAGE_KEY, 'true')
    analytics.trackWidgetClose(messages.length)
  }, [analytics, messages.length])

  // Keyboard shortcut: Escape to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        handleClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, handleClose])

  if (isDev) {
    console.log('[Nerd Chat] Render: isOpen =', isOpen)
  }

  return (
    <div className={`nerd-chat-widget nerd-chat-position-${position}`}>
      {/* Launcher Button - shown when closed */}
      {!isOpen && (
        <button
          className="nerd-chat-launcher"
          onClick={handleOpen}
          aria-label="Mở chat"
        >
          <span className="nerd-chat-launcher-icon">💬</span>
        </button>
      )}

      {/* Chat Window - shown when open */}
      {isOpen && (
        <div className="nerd-chat-window">
          {isDev && console.log('[Nerd Chat] Rendering chat window')}
          <Header brandName={brandName} onClose={handleClose} />

          <MessageList
            messages={messages}
            brandName={brandName}
            welcomeMessage={welcomeMessage}
            quickActions={quickActions}
            onQuickAction={handleQuickAction}
          />

          {isLoading && <LoadingState />}

          {error && (
            <ErrorState
              message={error}
              onRetry={() => {
                // Get last user message and retry
                const lastUserMessage = messages.filter(m => m.sender === 'user').pop()
                if (lastUserMessage) {
                  handleSend(lastUserMessage.text)
                }
              }}
            />
          )}

          {leadTrigger && (
            <LeadCaptureCard
              onSubmit={handleLeadSubmit}
              onClose={dismissLeadCapture}
            />
          )}

          {!isLoading && !leadTrigger && (
            <InputArea
              onSend={handleSend}
              disabled={isLoading}
              placeholder={`Nhắn tin cho ${brandName}...`}
            />
          )}
        </div>
      )}
    </div>
  )
}
