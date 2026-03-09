import React from 'react'

export const QuickActions = ({ actions, onClick }) => {
  if (!actions || actions.length === 0) return null

  return (
    <div className="nerd-chat-quick-actions">
      {actions.map((action, index) => (
        <button
          key={index}
          className="nerd-chat-quick-action"
          onClick={() => onClick(action)}
        >
          {action}
        </button>
      ))}
    </div>
  )
}
