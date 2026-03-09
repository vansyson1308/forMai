# Dify Chat Widget - Starter Kit

A lightweight, embeddable chatbot widget for Dify-powered AI assistants. Built with React + Vite.

## What Is This?

This is a **starter kit** for adding an AI chatbot to any website. It:

- Connects to [Dify](https://dify.ai) (open-source AI orchestration platform)
- Works as a drop-in embed script
- Includes a sample implementation for a coworking space ("Nerd Society")
- Is fully customizable for your own use case

## Two Ways to Use This

### Option A: Quick Sample (Coworking Operator)
Want to try it as-is for a coworking space? Just:
1. Run `npm run dev` to see the sample
2. Edit `.env` or `demo/embed-demo.html` to customize text
3. Build and embed

### Option B: Fork & Customize (Developer)
Want to build your own chatbot widget?
1. Fork this repo
2. Customize `src/utils/constants.js` defaults
3. Adapt `src/adapters/difyAdapter.js` for your business logic
4. Build your own branded widget

## Who Is This For?

- **Developers** who want to quickly add a Dify chatbot to their site
- **Startups** needing a ready-made chat widget they can customize
- **Agencies** building client projects on Dify

## Quick Start

### 1. Clone and Install

```bash
git clone <this-repo>
cd chat-widget
npm install
```

### 2. Development

```bash
npm run dev
```

Opens `http://localhost:5173` with hot reload.

### 3. Build for Production

```bash
npm run build
```

Output in `dist/`:
- `nerd-chat-widget.js` - Widget script
- `nerd-chat-widget.css` - Widget styles
- `index.html` - Demo page

## Mock Mode vs Real Mode

### Mock Mode (Default)
The widget works without any backend. It returns mock responses for testing.

```javascript
window.NERD_CHAT_CONFIG = {}  // Empty = mock mode
```

### Real Mode
Connect to your Dify application:

```javascript
window.NERD_CHAT_CONFIG = {
  difyUrl: 'https://api.dify.ai',  // or your self-hosted Dify
  difyToken: 'app-xxxxxxxxxxxx'     // your Dify API token
};
```

## Embedding

Add to any HTML page:

```html
<!-- Container -->
<div id="nerd-chat-widget"></div>

<!-- Config -->
<script>
  window.NERD_CHAT_CONFIG = {
    difyUrl: 'https://api.dify.ai',
    difyToken: 'app-xxx'
  };
</script>

<!-- Widget -->
<script src="nerd-chat-widget.js"></script>
<link rel="stylesheet" href="nerd-chat-widget.css">
```

See [EMBED.md](./EMBED.md) for more embedding options.

## Customization

All customization options are documented in [CUSTOMIZE.md](./CUSTOMIZE.md).

Key options:
| Option | Description | Default |
|--------|-------------|---------|
| `brandName` | Chat header title | `Chat Assistant` |
| `welcomeMessage` | Initial message | `Xin chào! Mình có thể giúp gì cho bạn?` |
| `quickActions` | Quick action buttons | `['Xem gói giá', 'Tìm hiểu thêm', 'Liên hệ']` |
| `position` | Widget position | `bottom-right` |

## Project Structure

```
chat-widget/
├── src/                    # Core widget source
│   ├── components/         # React components
│   ├── hooks/             # State management
│   ├── adapters/          # API adapters
│   ├── utils/             # Helpers & config
│   └── styles/            # CSS
├── demo/                   # Sample implementation
│   └── embed-demo.html    # Demo page (Nerd Society sample)
├── dist/                   # Build output (deploy this)
├── EMBED.md               # Embedding guide
├── CUSTOMIZE.md           # Customization guide
└── .env.example           # Environment variables template
```

## Starter vs Sample

This repo contains two things:

### Core/Starter (in `src/`)
- React widget components
- Dify API adapter
- Session & analytics hooks
- Generic defaults (brandName: "Chat Assistant")

### Sample Implementation (in `demo/`)
- `embed-demo.html` - A working example for "Nerd Society" coworking space
- Includes sample Dify responses for testing

**The sample is for demonstration only.** The starter code is in `src/` and is business-agnostic.

## Configuration Precedence

Config values are merged in this order (later wins):

1. Default values in `src/utils/constants.js`
2. Environment variables (`.env`) - dev only
3. `window.NERD_CHAT_CONFIG` - runtime override

## Requirements

- Node.js 18+
- A Dify application (for real mode)
- Modern browser (Chrome, Firefox, Safari, Edge)

## License

MIT

## Resources

- [Dify Documentation](https://docs.dify.ai)
- [Vite](https://vitejs.dev)
- [React](https://react.dev)
