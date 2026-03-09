import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { isDev } from './utils/constants'

// Mount to #nerd-chat-widget
const CONTAINER_ID = 'nerd-chat-widget'
const container = document.getElementById(CONTAINER_ID)

if (container) {
  const root = ReactDOM.createRoot(container)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
  if (isDev) {
    console.log('[Nerd Chat] Widget mounted successfully')
  }
} else {
  if (isDev) {
    console.error(`[Nerd Chat] Container #${CONTAINER_ID} not found.`)
    console.info('[Nerd Chat] Add <div id="nerd-chat-widget"></div> to your HTML')
  }
}
