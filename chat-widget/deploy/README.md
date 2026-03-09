# Deployment Guide

This guide explains how to deploy the widget to production.

---

## Quick Deploy

### Step 1: Build

```bash
cd chat-widget
npm run build
```

This creates the `dist/` folder with:
- `nerd-chat-widget.js`
- `nerd-chat-widget.css`

### Step 2: Deploy Files

Copy these files to your web server or CDN:

```
dist/
├── nerd-chat-widget.js
└── nerd-chat-widget.css
```

### Step 3: Add to Your Website

```html
<!-- Container -->
<div id="nerd-chat-widget"></div>

<!-- Config (runtime) -->
<script>
  window.NERD_CHAT_CONFIG = {
    difyUrl: 'https://api.dify.ai',
    difyToken: 'app-your-token'
  };
</script>

<!-- Widget -->
<link rel="stylesheet" href="/path/to/nerd-chat-widget.css">
<script src="/path/to/nerd-chat-widget.js"></script>
```

---

## Configuration

### Option 1: Runtime Config (Recommended)

Set config in HTML before loading widget:

```html
<script>
  window.NERD_CHAT_CONFIG = {
    difyUrl: 'https://api.dify.ai',
    difyToken: 'app-your-token',
    brandName: 'Your Brand',
    welcomeMessage: 'Hello! How can I help?'
  };
</script>
```

### Option 2: Build-Time Config

Edit `src/utils/constants.js` before building.

---

## Production Checklist

- [ ] Build runs without errors
- [ ] Widget loads on your website
- [ ] Chat works in mock mode
- [ ] Dify connection works (if using real mode)
- [ ] No console errors

---

## Troubleshooting

### Widget Not Loading

- Check container `<div id="nerd-chat-widget">` exists
- Check JS/CSS paths are correct
- Check browser console for errors

### Mock Mode Shows "MOCK" in Console

This is expected. Add `difyUrl` and `difyToken` to config for real mode.

### CORS Errors

Ensure your Dify app allows requests from your domain.

---

## Files Reference

| File | Purpose |
|------|---------|
| `nerd-chat-widget.js` | Widget JavaScript |
| `nerd-chat-widget.css` | Widget styles |
| `deploy/env/production.env.example` | Config template |
