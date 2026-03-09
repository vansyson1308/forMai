// Generate a simple UUID
export const generateId = () => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0
    const v = c === 'x' ? r : (r & 0x3 | 0x8)
    return v.toString(16)
  })
}

// Format timestamp to HH:MM
export const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
}

// Check if session is expired
export const isSessionExpired = (sessionTs) => {
  if (!sessionTs) return true
  return Date.now() - sessionTs > 24 * 60 * 60 * 1000
}
