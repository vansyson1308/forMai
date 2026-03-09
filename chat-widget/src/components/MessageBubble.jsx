import React from 'react'
import { formatTime } from '../utils/helpers'

export const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user'

  return (
    <div className={`nerd-chat-message nerd-chat-message-${isUser ? 'user' : 'assistant'}`}>
      <div className="nerd-chat-message-avatar">
        {isUser ? '👤' : '⚡'}
      </div>
      <div className="nerd-chat-message-content">
        <div className="nerd-chat-message-bubble">
          {message.text}
        </div>
        <div className="nerd-chat-message-time">
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  )
}
