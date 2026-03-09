# Dify Chat Widget - Embed Guide

## Quick Embed

```html
<!-- 1. Add container -->
<div id="nerd-chat-widget"></div>

<!-- 2. Configure (optional) -->
<script>
  window.NERD_CHAT_CONFIG = {
    difyUrl: 'https://api.dify.ai',
    difyToken: 'app-xxx',
    brandName: 'My Chat',
    welcomeMessage: 'Hello! How can I help?'
  };
</script>

<!-- 3. Load widget -->
<script src="nerd-chat-widget.js"></script>
<link rel="stylesheet" href="nerd-chat-widget.css">
```

---

## Configuration Options

| Option | Required | Default | Description |
|--------|----------|---------|-------------|
| `difyUrl` | No | (empty) | Dify instance URL |
| `difyToken` | No | (empty) | Dify API token |
| `position` | No | `bottom-right` | Button position: `bottom-right` or `bottom-left` |
| `brandName` | No | `Chat Assistant` | Chat header title |
| `welcomeMessage` | No | `Xin chào! Mình có thể giúp gì cho bạn?` | Initial welcome message |
| `quickActions` | No | `['Xem gói giá', 'Tìm hiểu thêm', 'Liên hệ']` | Quick action buttons (array) |

---

## Mock Mode vs Real Mode

### Mock Mode (Default)
Leave `difyUrl` and `difyToken` empty:

```javascript
window.NERD_CHAT_CONFIG = {
  difyUrl: '',
  difyToken: ''
};
```

Widget will use built-in mock responses for testing.

### Real Mode
Provide both `difyUrl` and `difyToken`:

```javascript
window.NERD_CHAT_CONFIG = {
  difyUrl: 'https://api.dify.ai',  // or your self-hosted Dify
  difyToken: 'app-xxxxxxxxxxxx'
};
```

---

## Environment Variables (Development)

For local development, copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then edit `.env` with your values:

```
VITE_DIFY_URL=https://api.dify.ai
VITE_DIFY_TOKEN=app-your-token-here
VITE_BRAND_NAME=Chat Assistant
VITE_WELCOME_MESSAGE=Xin chào! Mình có thể giúp gì cho bạn?
VITE_QUICK_ACTIONS=Xem gói giá,Tìm hiểu thêm,Liên hệ
```

These are used in development mode (`npm run dev`). For production, use `window.NERD_CHAT_CONFIG`.

---

## Build for Production

```bash
cd chat-widget
npm install
npm run build
```

Output files in `dist/`:
- `nerd-chat-widget.js` - Widget script
- `nerd-chat-widget.css` - Widget styles

---

## Embed Examples

### Simple HTML Page
```html
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <h1>Welcome to my website</h1>

  <div id="nerd-chat-widget"></div>

  <script>
    window.NERD_CHAT_CONFIG = {
      difyUrl: 'https://api.dify.ai',
      difyToken: 'app-xxx'
    };
  </script>
  <script src="nerd-chat-widget.js"></script>
</body>
</html>
```

### With Custom Position
```javascript
window.NERD_CHAT_CONFIG = {
  difyUrl: 'https://api.dify.ai',
  difyToken: 'app-xxx',
  position: 'bottom-left'
};
```

### With Custom Branding
```javascript
window.NERD_CHAT_CONFIG = {
  difyUrl: 'https://api.dify.ai',
  difyToken: 'app-xxx',
  brandName: 'My Company',
  welcomeMessage: 'Hello! How can we help?',
  quickActions: ['Pricing', 'Support', 'Contact']
};
```

---

## Requirements

- Container element: `<div id="nerd-chat-widget"></div>`
- Browser support: Modern browsers (Chrome, Firefox, Safari, Edge)
- No other dependencies required

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Widget not appearing | Check container `<div id="nerd-chat-widget">` exists |
| Console shows "MOCK mode" | Add `difyUrl` and `difyToken` to config |
| CORS errors | Ensure Dify allows requests from your domain |
| Styles broken | Ensure CSS file is loaded |

---

## Project Structure

```
chat-widget/
├── dist/                     # Build output (deploy these files)
│   ├── nerd-chat-widget.js   # Widget script
│   ├── nerd-chat-widget.css  # Widget styles
│   └── index.html            # Demo page
├── demo/                     # Sample implementation
├── src/                      # Source code (core/starter)
├── EMBED.md                  # This file
├── CUSTOMIZE.md              # Customization guide
└── README.md                 # Overview
```
