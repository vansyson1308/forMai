// Configuration - centralized config resolution
//
// STARTER vs SAMPLE NOTE:
// This file contains the DEFAULT values used when no configuration is provided.
// These defaults are intentionally GENERIC (not Nerd Society-specific).
// The Nerd Society sample implementation is in demo/ folder.
//
// CONFIG PRECEDENCE (highest to lowest):
// 1. window.NERD_CHAT_CONFIG (runtime override)
// 2. Environment variables (.env for dev)
// 3. These DEFAULT values

const DEFAULT_CONFIG = {
  // Dify backend (set via VITE_DIFY_URL or window.NERD_CHAT_CONFIG)
  difyUrl: import.meta.env.VITE_DIFY_URL || '',
  difyToken: import.meta.env.VITE_DIFY_TOKEN || '',

  // Brand customization (set via VITE_BRAND_NAME or window.NERD_CHAT_CONFIG)
  // STARTER DEFAULT: Generic chatbot name
  brandName: import.meta.env.VITE_BRAND_NAME || 'Chat Assistant',
  welcomeMessage: import.meta.env.VITE_WELCOME_MESSAGE || 'Xin chào! Mình có thể giúp gì cho bạn?',
  quickActions: import.meta.env.VITE_QUICK_ACTIONS
    ? import.meta.env.VITE_QUICK_ACTIONS.split(',')
    : ['Xem gói giá', 'Tìm hiểu thêm', 'Liên hệ'],

  // UI options
  position: import.meta.env.VITE_POSITION || 'bottom-right' // or 'bottom-left'
}

// localStorage keys
export const STORAGE_KEYS = {
  SESSION_ID: 'nerd_session_id',
  CONVERSATION_ID: 'nerd_conversation_id',
  MESSAGES: 'nerd_messages',
  SESSION_TS: 'nerd_session_ts'
}

// Constants
export const MAX_MESSAGES = 30
export const TTL_MS = 24 * 60 * 60 * 1000 // 24 hours

// Dev check - use for conditional debug logging
export const isDev = import.meta.env.DEV

// Config resolution
export const resolveConfig = () => {
  const defaultConfig = { ...DEFAULT_CONFIG }

  // Allow window override (highest priority)
  const windowConfig = window.NERD_CHAT_CONFIG || {}

  // Merge configs: defaults → env vars → window override
  const merged = {
    ...defaultConfig,
    ...windowConfig,
    // Quick actions needs special handling if passed as array in windowConfig
    quickActions: windowConfig.quickActions || defaultConfig.quickActions
  }

  // Determine mode based on config
  const isMockMode = !merged.difyUrl || !merged.difyToken

  // Validate required for real mode
  if (!isMockMode && merged.difyToken === 'YOUR_DIFY_API_TOKEN_HERE') {
    if (isDev) {
      console.warn('[Nerd Chat] Detected placeholder token, using mock mode')
    }
    return { ...merged, isMockMode: true }
  }

  return {
    ...merged,
    isMockMode
  }
}
