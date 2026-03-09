# Packaging & Handoff Guide

This document explains how to package, deploy, and hand off the Dify Chat Widget starter kit.

---

## 1. Three Ways to Use This Starter

| Scenario | What You Need | Dify App Required? |
|----------|---------------|-------------------|
| **Mock mode only** | Just widget code | ❌ No |
| **Connect to existing Dify** | Widget + Dify app URL/token | ✅ Yes |
| **Import sample app** | Widget + Dify app export | ✅ Yes |

---

## 2. Final Packaging Structure

### Recommended Overall Layout

```
dify-projects/
├── chat-widget/                 # THIS REPO - Widget starter
│   ├── src/                     # Core widget (generic)
│   ├── demo/                    # Sample implementation
│   ├── README.md                # Main docs
│   ├── EMBED.md                # Embed instructions
│   ├── CUSTOMIZE.md            # Customization guide
│   ├── PACKAGING.md            # This file
│   ├── .gitignore              # Ignores node_modules, dist, .env
│   └── .env.example            # Config template
│
├── dify-apps/                  # (OPTIONAL) Dify app exports
│   ├── coworking-chatbot/      # Nerd Society sample app
│   │   ├── app-export.json    # App structure (review before sharing)
│   │   ├── knowledge/         # Knowledge files (may contain sensitive data)
│   │   └── prompts.md         # Prompt templates
│   └── README.md               # How to import
│
└── docs/                       # (OPTIONAL) Extended documentation
    └── deployment.md           # VPS deployment guide
```

> **Note on `dist/`:** This folder is created by `npm run build`. It contains the final widget files (`nerd-chat-widget.js`, `nerd-chat-widget.css`). Do NOT commit `dist/` to git—it should be built fresh for each release and deployed separately.

### What Belongs In This Repo (chat-widget/)

| Folder/File | Commit? | Notes |
|------------|---------|-------|
| `src/` | ✅ Yes | Core starter code |
| `demo/` | ✅ Yes | Sample implementation |
| `dist/` | ❌ No | Build artifact, deploy separately |
| `.env.example` | ✅ Yes | Safe config template |
| Dify app exports | ⚠️ Review | Check for secrets before sharing |
| Knowledge files | ⚠️ Review | May contain sensitive data |
| Real `.env` files | ❌ Never | Contains secrets |

---

## 3. Low-Tech Handoff Checklist

Use this if you just want the coworking chatbot working quickly.

### Option A: Mock Mode (No Dify Needed)
Works immediately without any backend:

```bash
git clone <repo-url>
cd chat-widget
npm install
npm run dev
```

Open `http://localhost:5173`. Widget works with sample responses.

### Option B: Connect to Real Dify

#### Step 1: Get the Code
```bash
git clone <repo-url>
cd chat-widget
npm install
```

#### Step 2: Configure
Create a `.env` file in the chat-widget folder (copy from `.env.example`):

```
VITE_DIFY_URL=https://api.dify.ai
VITE_DIFY_TOKEN=app-your-token-here
VITE_BRAND_NAME=Your Brand
VITE_WELCOME_MESSAGE=Your welcome message
```

#### Step 3: Get Your Dify App Ready
1. Go to Dify dashboard
2. Create new app or import existing app
3. Get API token from app settings

#### Step 4: Test
```bash
npm run dev
```
Open `http://localhost:5173`. Chat should connect to Dify.

#### Step 5: Build
```bash
npm run build
```

#### Step 6: Embed
Copy files from `dist/` folder to your website:
- `nerd-chat-widget.js`
- `nerd-chat-widget.css`
- Add this to your HTML: `<div id="nerd-chat-widget"></div>`

---

## 4. Developer Fork/Customize Checklist

Use this if you're adapting the starter for another business.

### Step 1: Fork the Repo
```bash
git clone <your-fork-url>
cd chat-widget
npm install
```

### Step 2: Change Defaults
Edit `src/utils/constants.js`:
```javascript
brandName: 'Your Brand',
welcomeMessage: 'Your welcome message',
quickActions: ['Action 1', 'Action 2', 'Action 3'],
```

### Step 3: Adapt Dify Adapter (Optional)
Edit `src/adapters/difyAdapter.js`:
- Change mock responses for your business
- Add business-specific logic

### Step 4: Change Styles
Edit `src/styles/widget.css`:
- Colors
- Fonts
- Sizes

### Step 5: Build & Deploy
```bash
npm run build
# Deploy dist/ to your CDN or server
```

---

## 5. Commit Policy

### Always Commit
- Source code (`src/`)
- Documentation (`*.md`)
- Configuration templates (`.env.example`)
- Demo files (`demo/`)
- Build config (`vite.config.js`, `package.json`)

### Never Commit
- Real `.env` files (contains secrets)
- `node_modules/` (dependencies)
- `dist/` (build artifacts)
- Log files (`*.log`)
- Editor-specific files (`.vscode/settings.json`)

### Review Before Committing
- Dify app export JSON - may contain API keys or sensitive prompts
- Knowledge base files - may contain confidential documents
- Screenshots or recordings showing credentials

### Dify App Export Guidance

When exporting a Dify app:
- **Safe to share**: App structure, prompt templates, workflow definitions
- **Review before sharing**: API tokens (usually not included but verify)
- **Never share**: Runtime credentials, private knowledge base content

Export from Dify dashboard → App Settings → Export. Review the exported JSON before committing to any shared repo.

---

## 6. Deployment Readiness Notes

### What Runs Where

```
┌─────────────────┐      ┌─────────────────┐
│   User Browser  │─────▶│   Your Website  │
│                 │      │  (widget embed) │
└─────────────────┘      └────────┬────────┘
                                  │
                                  ▼ (API call)
                         ┌─────────────────┐
                         │    Dify API     │
                         │  (your instance) │
                         └─────────────────┘
```

### Frontend (Widget)
- **Runs in**: User's browser
- **Deploy to**: Your website / CDN / Vercel / Netlify
- **Files needed**:
  - `nerd-chat-widget.js`
  - `nerd-chat-widget.css`
  - HTML container: `<div id="nerd-chat-widget"></div>`

### Backend (Dify)
- **Runs in**: Dify cloud or self-hosted VPS
- **You need**:
  - Dify application configured
  - Knowledge base uploaded
  - API token (keep secret!)

### Deployment Separation

| Component | Where to Deploy | How |
|-----------|----------------|-----|
| Widget frontend | Your website/CDN | Build with `npm run build`, copy dist/ |
| Dify backend | Dify cloud | Configure in Dify dashboard |
| Dify app config | Local backup | Export JSON from Dify (optional) |

---

## 7. Release/Versioning Recommendation

### Recommended First Release: `v1.0.0`

For a starter kit, we recommend starting with a stable `v1.0.0` rather than RC:

```
v1.0.0  = First stable release
```

This clearly signals "ready for production use" to anyoneforking the repo.

### Version Progression

```
v1.0.0        → Initial stable release
v1.0.1        → Bug fixes
v1.1.0        → New features (backward compatible)
v2.0.0        → Breaking changes
```

### When to Increment

| Change | Bump |
|--------|------|
| Breaking changes | Major (1.0.0 → 2.0.0) |
| New features | Minor (1.0.0 → 1.1.0) |
| Bug fixes, docs | Patch (1.0.0 → 1.0.1) |

### Tagging Commands

```bash
# Tag the release
git tag v1.0.0

# Push tag
git push origin v1.0.0
```

---

## 8. Recommended Next Real-World Actions

### Step 1: Quick Test
```bash
npm run dev
```
Verify widget works in browser at `http://localhost:5173`.

### Step 2: Verify Your Dify App
If using real mode:
1. Configure `.env` with your Dify URL and token
2. Test sending a message
3. Verify response comes from Dify

### Step 3: Build for Production
```bash
npm run build
```
Verify `dist/` folder contains the widget files.

### Step 4: Deploy Widget
Copy `dist/` files to your website or CDN.

### Step 5: Tag the Release (Optional)
```bash
git tag v1.0.0
git push origin v1.0.0
```

---

### Files to Keep Private

- Real Dify API tokens
- `.env` files
- Dify app exports (unless reviewed)

### Files Safe to Share

- Widget source code
- Documentation
- `.env.example` (template)
- Built `dist/` files (deployed separately)
