# Release Assets Guide

This guide explains how to prepare sample Dify app exports and knowledge files for sharing with the widget starter.

---

## 1. Recommended Release Asset Structure

### Option A: Combined Structure (Simpler)

```
dify-apps/
├── coworking-chatbot/          # Sample app folder
│   ├── app-export.json        # Dify app export
│   ├── knowledge/              # Knowledge files
│   │   ├── README.md          # What's in this folder
│   │   └── (your .md/.txt files)
│   ├── prompts.md             # Extracted prompts
│   └── README.md              # How to import
```

### Option B: Separate Knowledge (For Multiple Apps)

```
dify-apps/
├── coworking-chatbot/
│   ├── app-export.json
│   └── README.md
├── knowledge-samples/
│   ├── coworking-basics/      # Basic coworking info
│   │   ├── files/
│   │   └── README.md
│   └── pricing-info/
│       ├── files/
│       └── README.md
```

**Recommendation:** Start with Option A. Move to Option B only if you have multiple apps sharing knowledge.

---

## 2. Sample File Naming Convention

### App Exports

| File | Naming | Example |
|------|--------|---------|
| App export | `{app-name}-v{version}.json` | `coworking-chatbot-v1.0.json` |
| Or simple | `app-export.json` | `app-export.json` |

**Recommendation:** Use simple `app-export.json` for starter. Version in filename adds complexity.

### Knowledge Files

| Type | Naming | Example |
|------|--------|---------|
| Markdown | `{topic}.md` | `pricing.md`, `facilities.md` |
| Text | `{topic}.txt` | `faq.txt` |
| PDFs | `{topic}.pdf` | `brochure.pdf` |

### Prompts

| Type | Naming | Example |
|------|--------|---------|
| System prompt | `system-prompt.md` | `system-prompt.md` |
| Instructions | `instructions.md` | `instructions.md` |

---

## 3. What to Include vs Exclude

### Include in Sample App Export

| Item | Include? | Why |
|------|----------|-----|
| App structure/workflow | ✅ Yes | Shows how chatbot is built |
| Prompt templates | ✅ Yes | Users can learn from examples |
| UI settings | ✅ Yes | Shows configuration |
| Tool definitions | ✅ Yes | Shows what the bot can do |
| **API tokens** | ❌ No | Never include |
| **Runtime credentials** | ❌ No | Never include |
| **Private knowledge content** | ❌ No | May contain sensitive data |

### Include in Sample Knowledge Files

| Item | Include? | Why |
|------|----------|-----|
| Sample FAQs | ✅ Yes | Shows knowledge structure |
| Generic info pages | ✅ Yes | Safe to share |
| Pricing templates | ✅ Yes | Good starting point |
| **Real customer data** | ❌ No | Privacy violation |
| **Internal docs** | ❌ No | May be confidential |
| **Personal information** | ❌ No | GDPR/privacy issues |
| **Credentials/access info** | ❌ No | Security risk |

### Sample Knowledge Topics (Safe to Include)

- Generic FAQ content
- Public pricing information
- General company descriptions
- Product/service overviews
- Public event information
- Sample support responses

---

## 4. Asset Preparation Checklist

Before sharing or committing any Dify app export or knowledge files:

### Step 1: Review App Export
- [ ] Open `app-export.json` in a text editor
- [ ] Search for any API keys or tokens: `grep -i "token\|key\|secret" app-export.json`
- [ ] Verify no real credentials present
- [ ] Check prompt templates for sensitive info
- [ ] Review any embedded URLs don't reveal internal systems

### Step 2: Review Knowledge Files
- [ ] Read each file for:
  - [ ] Customer names or contact info
  - [ ] Internal URLs or system names
  - [ ] Pricing that might be outdated
  - [ ] Confidential business information
- [ ] Remove or redact any sensitive content

### Step 3: Create Documentation
- [ ] Add `README.md` to each folder explaining:
  - What this app/knowledge is
  - How to import it
  - Any prerequisites
  - What to customize

### Step 4: Test Import
- [ ] Import the app in a fresh Dify account
- [ ] Verify it works correctly
- [ ] Test basic conversations

---

## 5. Review Before Sharing

### Minimum Review Checklist

| Check | Done? |
|-------|-------|
| No API tokens in export | ⬜ |
| No real customer data | ⬜ |
| No internal URLs | ⬜ |
| No credentials/access codes | ⬜ |
| README explains import process | ⬜ |
| Tested import works | ⬜ |

### Red Flags to Watch For

```
# Search for these in exported files:
grep -i "api" app-export.json
grep -i "token" app-export.json
grep -i "key" app-export.json
grep -i "secret" app-export.json
grep -i "password" app-export.json
grep -i "http://" app-export.json  # Internal URLs
grep -i "@example.com" app-export.json  # Fake emails OK
grep -i "@company.com" app-export.json  # Real domain = review
```

---

## 6. Folder Structure Template

### Template: dify-apps/{app-name}/

```
dify-apps/
└── {app-name}/
    ├── app-export.json          # REQUIRED: Dify export
    ├── README.md                # REQUIRED: Import instructions
    ├── knowledge/               # OPTIONAL: Knowledge files
    │   ├── README.md           # What's in this folder
    │   └── *.md, *.txt
    └── prompts.md              # OPTIONAL: Extracted prompts
```

### README.md Template

```markdown
# {App Name}

Brief description of what this chatbot does.

## How to Import

1. Go to Dify dashboard
2. Click "Create App" → "Import DSL File"
3. Select `app-export.json`
4. Configure API token
5. Test the chatbot

## What's Included

- Main chatbot workflow
- Knowledge base (if in knowledge/ folder)
- Custom tools (if any)

## What You Need to Configure

- API token (generate in App Settings)
- Knowledge base (upload your own)
- Branding (name, description)

## Customization

Notes on how to adapt this for different businesses.
```

---

## 7. Recommended Next Steps

### For This Starter Kit

1. **Create sample app export** (optional but helpful)
   - Export from Dify dashboard
   - Review for secrets
   - Place in `dify-apps/coworking-chatbot/`

2. **Create sample knowledge** (optional)
   - Add generic FAQ content
   - Place in `dify-apps/coworking-chatbot/knowledge/`

3. **Document the release**
   - Update README with Dify app import instructions
   - Or add separate guide

### Before Sharing Publicly

- [ ] Run through Review Checklist
- [ ] Test imports work
- [ ] Verify no secrets in exports
- [ ] Check knowledge files are appropriate

---

## 8. Quick Reference: Safe vs Unsafe

### Safe to Include

- App workflow/structure definitions
- Generic prompt templates
- Public FAQ content
- Sample pricing (not real/current)
- General company descriptions

### Never Include

- API tokens or keys
- Real customer data
- Internal system URLs
- Confidential documents
- Personal information
- Authentication credentials

### Review Required

- Prompts with specific business details
- Knowledge files mentioning real people
- URLs pointing to non-public resources
- Pricing that might be sensitive
