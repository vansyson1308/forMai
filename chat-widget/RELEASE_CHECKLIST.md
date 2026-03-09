# Release Checklist

Use this checklist before releasing a new version of the widget.

## Pre-Release Checks

### Local Dev Run
- [ ] `npm run dev` starts without errors
- [ ] Widget appears in browser at `http://localhost:5173`
- [ ] Hot reload works when editing files

### Build Pass
- [ ] `npm run build` completes successfully
- [ ] Output files exist in `dist/`:
  - [ ] `nerd-chat-widget.js`
  - [ ] `nerd-chat-widget.css`
  - [ ] `index.html`

### Mock Mode Test
- [ ] Open widget (no config)
- [ ] Send a message
- [ ] Receive mock response
- [ ] Quick actions work
- [ ] No console errors

### Real Mode Test
- [ ] Set `difyUrl` and `difyToken` in config
- [ ] Send a message
- [ ] Receive real Dify response
- [ ] Conversation continuity works

### Embed Test
- [ ] Open `dist/index.html` in browser
- [ ] Widget loads correctly
- [ ] Styles applied correctly
- [ ] Position correct (bottom-right/bottom-left)

## Documentation Checks

### README.md
- [ ] Project purpose is clear
- [ ] Quick start instructions work
- [ ] Mock vs Real mode explained
- [ ] Embed example works

### EMBED.md
- [ ] Quick embed works (copy-paste)
- [ ] All config options documented
- [ ] Troubleshooting section helpful

### CUSTOMIZE.md
- [ ] All config options listed
- [ ] Three methods explained clearly
- [ ] Examples for different businesses

### .env.example
- [ ] Matches all supported config options
- [ ] Comments explain each variable

## Security Checks

- [ ] No hardcoded secrets in source
- [ ] `.env` is in `.gitignore`
- [ ] Placeholder tokens clearly marked

## Sample Customization Check

- [ ] Can change brandName without code changes
- [ ] Can change welcomeMessage without code changes
- [ ] Can change quickActions without code changes
- [ ] Can switch between mock and real mode

## Post-Release

- [ ] Tag version (e.g., `v1.0.0`)
- [ ] Build output committed or released
- [ ] Changelog updated (if applicable)
