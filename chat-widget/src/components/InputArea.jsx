import React, { useState, useRef, useEffect } from 'react'

export const InputArea = ({ onSend, disabled, placeholder }) => {
  const [value, setValue] = useState('')
  const inputRef = useRef(null)

  // Focus input when enabled
  useEffect(() => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus()
    }
  }, [disabled])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value.trim() || disabled) return

    onSend(value.trim())
    setValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <form className="nerd-chat-input-area" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="nerd-chat-input"
        placeholder={placeholder || 'Nhắn tin...'}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
      />
      <button
        type="submit"
        className="nerd-chat-send"
        disabled={disabled || !value.trim()}
        aria-label="Gửi tin nhắn"
      >
        ➤
      </button>
    </form>
  )
}
