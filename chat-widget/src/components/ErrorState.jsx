import React from 'react'

export const ErrorState = ({ message, onRetry }) => {
  return (
    <div className="nerd-chat-error">
      <div className="nerd-chat-error-icon">⚠️</div>
      <div className="nerd-chat-error-text">
        {message || 'Đã có lỗi xảy ra'}
      </div>
      {onRetry && (
        <button className="nerd-chat-error-retry" onClick={onRetry}>
          Thử lại
        </button>
      )}
      <div className="nerd-chat-error-fallback">
        Hoặc gọi trực tiếp: <strong>036 848 3689</strong>
      </div>
    </div>
  )
}
