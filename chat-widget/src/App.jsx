import React from 'react'
import { ChatWidget } from './components/ChatWidget'
import { resolveConfig, isDev } from './utils/constants'
import './styles/widget.css'

function App() {
  // Centralized config resolution
  // - Uses window.NERD_CHAT_CONFIG if available
  // - Defaults to empty config (mock mode)
  // - Detects mock vs real mode automatically
  const config = resolveConfig()

  // Log mode on init
  React.useEffect(() => {
    if (isDev) {
      console.log('[Nerd Chat] Mode:', config.isMockMode ? 'MOCK' : 'REAL')
    }
  }, [config.isMockMode])

  // Remove config.isMockMode before passing to component
  const { isMockMode, ...widgetConfig } = config

  return <ChatWidget config={widgetConfig} />
}

export default App
