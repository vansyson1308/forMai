import React, { useEffect, useRef } from 'react'
import { MessageBubble } from './MessageBubble'
import { QuickActions } from './QuickActions'

export const MessageList = ({ messages, brandName, welcomeMessage, quickActions, onQuickAction }) => {
  const listRef = useRef(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="nerd-chat-messages" ref={listRef}>
        <div className="nerd-chat-empty">
          <div className="nerd-chat-empty-icon">⚡</div>
          <div className="nerd-chat-empty-title">{brandName}</div>
          <div className="nerd-chat-empty-text">{welcomeMessage}</div>
          <QuickActions
            actions={quickActions}
            onClick={onQuickAction}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="nerd-chat-messages" ref={listRef}>
      {messages.map((message, index) => (
        <React.Fragment key={message.id}>
          <MessageBubble message={message} />
          {message.sender === 'assistant' && message.quickActions && (
            <QuickActions
              actions={message.quickActions}
              onClick={onQuickAction}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
