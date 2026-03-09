import React from 'react'

export const Header = ({ brandName, onClose }) => {
  return (
    <div className="nerd-chat-header">
      <div className="nerd-chat-header-title">
        <span className="nerd-chat-header-icon">⚡</span>
        <span>{brandName}</span>
      </div>
      <button
        className="nerd-chat-header-close"
        onClick={onClose}
        aria-label="Đóng chat"
      >
        ✕
      </button>
    </div>
  )
}
