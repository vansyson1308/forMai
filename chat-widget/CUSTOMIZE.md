# Customization Guide

This guide explains how to customize the chat widget for your own use case.

## Quick Decision: Which Method?

| Your Situation | Use Method |
|----------------|------------|
| Just want to test with sample | Run `npm run dev`, it works out of the box |
| Quick text changes | Method 1: Runtime Config |
| Local development | Method 2: Environment Variables |
| Forking for own product | Method 3: Edit Source Code |

## Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `difyUrl` | string | `''` | Dify instance URL (empty = mock mode) |
| `difyToken` | string | `''` | Dify API token |
| `brandName` | string | `Chat Assistant` | Header title |
| `welcomeMessage` | string | `Xin chào! Mình có thể giúp gì cho bạn?` | Initial message |
| `quickActions` | array | `['Xem gói giá', 'Tìm hiểu thêm', 'Liên hệ']` | Quick action buttons |
| `position` | string | `bottom-right` | Widget position (`bottom-right` or `bottom-left`) |

## Method 1: Runtime Config (Production)

Set `window.NERD_CHAT_CONFIG` before loading the widget:

```html
<script>
  window.NERD_CHAT_CONFIG = {
    difyUrl: 'https://api.dify.ai',
    difyToken: 'app-xxx',
    brandName: 'My Company',
    welcomeMessage: 'Hello! How can we help?',
    quickActions: ['Pricing', 'Support', 'Contact'],
    position: 'bottom-right'
  };
</script>
<script src="nerd-chat-widget.js"></script>
```

## Method 2: Environment Variables (Development)

Create a `.env` file in the project root:

```bash
VITE_DIFY_URL=https://api.dify.ai
VITE_DIFY_TOKEN=app-your-token-here
VITE_BRAND_NAME=My Company
VITE_WELCOME_MESSAGE=Hello! How can we help?
VITE_QUICK_ACTIONS=Pricing,Support,Contact
VITE_POSITION=bottom-right
```

Then run `npm run dev`.

## Method 3: Edit Source Code

For deeper customization, edit `src/utils/constants.js`:

```javascript
const DEFAULT_CONFIG = {
  difyUrl: import.meta.env.VITE_DIFY_URL || '',
  difyToken: import.meta.env.VITE_DIFY_TOKEN || '',
  brandName: import.meta.env.VITE_BRAND_NAME || 'Your Brand',
  welcomeMessage: import.meta.env.VITE_WELCOME_MESSAGE || 'Your welcome message',
  quickActions: import.meta.env.VITE_QUICK_ACTIONS
    ? import.meta.env.VITE_QUICK_ACTIONS.split(',')
    : ['Action 1', 'Action 2', 'Action 3'],
  position: 'bottom-right'
}
```

## Adapting for Different Businesses

### Coworking Space

```javascript
window.NERD_CHAT_CONFIG = {
  brandName: 'Space Assistant',
  welcomeMessage: 'Chào bạn! Tìm hiểu về không gian làm việc?',
  quickActions: ['Xem giá', 'Đặt tour', 'Liên hệ']
};
```

### Restaurant

```javascript
window.NERD_CHAT_CONFIG = {
  brandName: 'Restaurant Bot',
  welcomeMessage: 'Xin chào! Đặt bàn hay tìm hiểu menu?',
  quickActions: ['Đặt bàn', 'Xem menu', 'Khuyến mãi']
};
```

### E-commerce

```javascript
window.NERD_CHAT_CONFIG = {
  brandName: 'Shop Assistant',
  welcomeMessage: 'Chào bạn! Tìm sản phẩm nào?',
  quickActions: ['Sản phẩm', 'Đơn hàng', 'Liên hệ']
};
```

## Changing Styles

Edit `src/styles/widget.css`. All classes are prefixed with `nerd-chat-`:

```css
/* Change colors */
.nerd-chat-header {
  background: #1a1a2e;
}

.nerd-chat-message-user {
  background: #4ade80;
  color: #000;
}

/* Change fonts */
.nerd-chat-widget {
  font-family: 'Your Font', sans-serif;
}

/* Change size */
.nerd-chat-window {
  width: 400px;
  height: 600px;
}
```

## Config Precedence

Config values are applied in this order (later = higher priority):

1. **Source defaults** in `src/utils/constants.js`
2. **Environment variables** (`.env`) - dev only
3. **Runtime config** (`window.NERD_CHAT_CONFIG`) - production

## Sample-Specific Files

These files contain Nerd Society sample text (you may customize or replace):

| File | What's Sample |
|------|---------------|
| `demo/embed-demo.html` | Full sample webpage |
| `src/utils/constants.js` | Default config (generic, not Nerd Society) |
| `src/adapters/difyAdapter.js` | Mock responses for testing |

## Build and Deploy

After customization:

```bash
npm run build
```

Deploy the `dist/` folder contents to your server or CDN.

## Next Steps

- Configure your Dify application with proper prompts
- Set up lead capture webhooks (see `LeadCaptureCard.jsx`)
- Add analytics (GA4, Mixpanel) in `useAnalytics.js`
