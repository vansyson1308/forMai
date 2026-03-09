# Nerd Society Chatbot — Full Solution

A complete, ready-to-use chatbot system for coworking spaces. This repo includes everything you need to run your own AI-powered chat assistant.

## What This Does

This system has two parts that work together:

1. **Chat Widget** — The chat box that appears on your website
2. **Dify Backend** — The AI brain that understands questions and answers

When someone visits your website and types a question, the widget sends it to Dify, which processes the question and returns an answer.

## Who This Is For

| User Type | How You'll Use This |
|-----------|-------------------|
| **Coworking Operator** | Run locally, customize the chatbot, embed on your website |
| **Low-Code Builder** | Use the widget without coding; configure via simple text files |
| **Developer** | Fork and customize the widget and Dify app for any business |

---

## Quick Start (5 Minutes)

### Step 1 — Start the AI Server

```bash
cd docker
docker compose up -d
```

Wait about 5 minutes for it to start. Open http://localhost — you should see the Dify login page.

### Step 2 — Create Your Account

1. Open http://localhost
2. Click "Create admin account"
3. Enter your email and password

### Step 3 — Create the Chatbot

1. Click **Create New App**
2. Choose **Chatflow**
3. Name it "Nerd Society Chatbot"
4. Click **Publish** when ready

### Step 4 — Get Your API Token

1. Go to your app settings
2. Click **API Access**
3. Copy the token (it looks like `app-xxxxxxxx`)

### Step 5 — Configure the Widget

```bash
cd chat-widget
cp .env.example .env
```

Edit `.env` and replace the token:

```
VITE_DIFY_TOKEN=app-your-token-here
```

### Step 6 — Run the Widget

```bash
npm install
npm run dev
```

Open http://localhost:5173 — you should see the chat widget!

---

## What Are These Things?

| Term | What It Means |
|------|--------------|
| **Dify** | The AI platform that processes questions and answers |
| **DIFY_URL** | The web address of your Dify server (`http://localhost` = your computer) |
| **DIFY_TOKEN** | A secret key that lets the widget talk to Dify |
| **Chat Widget** | The chat box on your website |

---

## Common Questions

### How do I change the chatbot name?

Edit `chat-widget/.env`:

```
VITE_BRAND_NAME=Your Company Name
```

### How do I change the welcome message?

Edit `chat-widget/.env`:

```
VITE_WELCOME_MESSAGE=Hello! How can I help?
```

### How do I add my own Q&A content?

1. Upload documents to Dify Knowledge
2. The chatbot will use them to answer questions

### How do I put this on my website?

Run `npm run build` in `chat-widget/`, then copy the files from `dist/` to your website.

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Docker won't start | Make sure Docker Desktop is running |
| Widget not loading | Check `.env` has correct DIFY_TOKEN |
| No responses from chatbot | Check Dify is running at http://localhost |

---

## What's Included

```
.
├── docker/              # AI server (Dify)
├── chat-widget/         # Chat widget for your website
├── knowledge/           # Sample content for the chatbot
├── scripts/             # Helper scripts
└── docs/                # Setup guides
```

---

## Need Help?

- See [docs/FULLSTACK_QUICKSTART.md](./docs/FULLSTACK_QUICKSTART.md) for detailed setup
- See [docs/DIFY_LOCAL_SETUP.md](./docs/DIFY_LOCAL_SETUP.md) for Dify configuration
- See [docs/WIDGET_LOCAL_SETUP.md](./docs/WIDGET_LOCAL_SETUP.md) for widget configuration

---

## Note on Data

The file `backend/data/leads.json` will be created automatically when users submit their contact information through the chatbot. This file is not included in the repository for privacy reasons. A sample template is provided at `backend/data/leads.sample.json`.
