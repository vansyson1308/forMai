import React, { useState } from 'react'
import { isDev } from '../utils/constants'

export const LeadCaptureCard = ({ onSubmit, onClose }) => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!phone.trim()) return

    setLoading(true)

    // Phase 10A: Placeholder - log to console only
    if (isDev) {
      console.log('[LeadCaptureCard] Submit:', { name, phone })
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800))

    setLoading(false)
    setSubmitted(true)

    // Notify parent (for analytics)
    onSubmit({ name, phone })
  }

  if (submitted) {
    return (
      <div className="nerd-chat-lead-card nerd-chat-lead-success">
        <div className="nerd-chat-lead-success-icon">✓</div>
        <div className="nerd-chat-lead-success-text">
          Cảm ơn! Team sẽ liên hệ bạn trong 24h
        </div>
        <button className="nerd-chat-lead-close-btn" onClick={onClose}>
          Đóng
        </button>
      </div>
    )
  }

  return (
    <div className="nerd-chat-lead-card">
      <div className="nerd-chat-lead-header">
        <span>📝 Đăng ký tư vấn</span>
        <button className="nerd-chat-lead-close" onClick={onClose}>✕</button>
      </div>
      <form className="nerd-chat-lead-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Tên của bạn (optional)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="nerd-chat-lead-input"
        />
        <input
          type="tel"
          placeholder="Số điện thoại *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="nerd-chat-lead-input"
          required
        />
        <button
          type="submit"
          className="nerd-chat-lead-submit"
          disabled={loading || !phone.trim()}
        >
          {loading ? 'Đang gửi...' : 'Gửi thông tin'}
        </button>
      </form>
    </div>
  )
}
