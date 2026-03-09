// Dify API Adapter
// Handles all communication with Dify chatbot backend
// Normalizes responses into stable shape for UI

import { isDev } from '../utils/constants'

// Normalized response shape:
// {
//   answer: string,
//   conversationId: string | null,
//   quickActions: string[] | null,
//   leadTrigger: boolean,
//   error: string | null
// }

export const createDifyAdapter = (config) => {
  const { difyUrl, difyToken } = config

  if (isDev) {
    console.log('[Nerd Chat] Using REAL Dify adapter')
  }

  // Send message to Dify
  const sendMessage = async ({ text, conversationId, sessionId }) => {
    const url = `${difyUrl}/v1/chat-messages`

    if (isDev) {
      console.log('[Nerd Chat] Sending message:', { text, conversationId: conversationId || 'new' })
    }

    const body = {
      query: text,
      user: sessionId,
      response_mode: 'blocking' // Non-streaming for v1
    }

    // Add conversation_id if exists (for continuity)
    if (conversationId) {
      body.conversation_id = conversationId
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${difyToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      if (!response.ok) {
        // Normalize error response
        let errorMessage = `HTTP ${response.status}`
        try {
          const errorData = await response.json()
          errorMessage = errorData.message || errorMessage
        } catch (e) {
          // Ignore JSON parse error
        }
        if (isDev) {
          console.error('[Nerd Chat] API error:', errorMessage)
        }
        return normalizeError(errorMessage)
      }

      const data = await response.json()

      if (isDev) {
        console.log('[Nerd Chat] Response received:', {
          answerLength: data.answer?.length || 0,
          conversationId: data.conversation_id,
          hasQuickActions: !!data.metadata?.quick_actions,
          leadTrigger: data.metadata?.lead_capture
        })
      }

      // Normalize successful response
      return normalizeResponse(data, conversationId)

    } catch (err) {
      // Network error or other
      if (isDev) {
        console.error('[Nerd Chat] Network error:', err.message)
      }
      return normalizeError(err.message || 'Network error')
    }
  }

  return {
    sendMessage
  }
}

// Mock adapter for development/testing
export const createMockDifyAdapter = () => {
  return {
    sendMessage: async ({ text, conversationId }) => {
      if (isDev) {
        console.log('[Nerd Chat] Using MOCK adapter')
        console.log('[Nerd Chat] Sending message:', { text, conversationId: conversationId || 'new' })
      }

      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Mock responses based on keywords
      let answer = 'Xin chào! Mình là chatbot. Bạn cần hỗ trợ gì?'
      let quickActions = ['Tìm hiểu thêm', 'Liên hệ']
      let leadTrigger = false

      const lowerText = text.toLowerCase()

      if (lowerText.includes('giá') || lowerText.includes('price')) {
        answer = 'Giá dịch vụ: Vui lòng liên hệ để được báo giá chi tiết.'
      } else if (lowerText.includes('địa chỉ') || lowerText.includes('location')) {
        answer = 'Cảm ơn bạn quan tâm. Liên hệ để được tư vấn chi tiết.'
      } else if (lowerText.includes('đăng ký') || lowerText.includes('register') || lowerText.includes('dùng thử')) {
        answer = 'Được rõ! Bạn cho mình xin số điện thoại để team liên hệ nhé.'
        leadTrigger = true
      } else if (lowerText.includes('thành viên') || lowerText.includes('membership')) {
        answer = 'Chúng tôi có các gói membership đa dạng. Bạn quan tâm gói nào?'
      } else if (lowerText.includes('không gian') || lowerText.includes('space')) {
        answer = 'Chúng tôi có đầy đủ tiện nghi hiện đại. Bạn muốn tìm hiểu thêm?'
      }

      if (isDev) {
        console.log('[Nerd Chat] Mock response:', {
          answerLength: answer.length,
          leadTrigger,
          quickActions
        })
      }

      return {
        answer,
        conversationId: conversationId || 'mock-conv-' + Date.now(),
        quickActions,
        leadTrigger,
        error: null
      }
    }
  }
}

// Normalize Dify response into stable shape
const normalizeResponse = (data, previousConversationId) => {
  return {
    answer: data.answer || '',
    conversationId: data.conversation_id || previousConversationId || null,
    quickActions: data.metadata?.quick_actions || null,
    leadTrigger: data.metadata?.lead_capture === true,
    error: null
  }
}

// Normalize error into stable shape
const normalizeError = (message) => {
  return {
    answer: '',
    conversationId: null,
    quickActions: null,
    leadTrigger: false,
    error: message
  }
}
