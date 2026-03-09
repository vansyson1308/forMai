// Nerd Society - Lead Collection API
// Simple MVP: JSON file storage, basic validation

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY || null; // Optional: set for production

// Config
const DATA_FILE = path.join(__dirname, '..', 'data', 'leads.json');
const MAX_NAME_LENGTH = 100;
const MAX_NOTES_LENGTH = 500;

// Middleware
app.use(cors());
app.use(express.json({ limit: '2kb' })); // Prevent large payloads

// Init data file
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, JSON.stringify({ leads: [] }));

// Helpers
const readLeads = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
const writeLeads = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
const validateEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// POST /api/leads - Create lead
app.post('/api/leads', (req, res) => {
  const { name, phone, email, interest, notes } = req.body;

  // Validate phone (required)
  if (!phone) {
    return res.status(400).json({ error: 'PHONE_REQUIRED', message: 'Số điện thoại là bắt buộc' });
  }

  const phoneClean = String(phone).replace(/\D/g, '');
  if (phoneClean.length < 10 || phoneClean.length > 11) {
    return res.status(400).json({ error: 'INVALID_PHONE', message: 'Số điện thoại không hợp lệ' });
  }

  // Validate email (optional)
  if (email && !validateEmail(email)) {
    return res.status(400).json({ error: 'INVALID_EMAIL', message: 'Email không hợp lệ' });
  }

  // Sanitize & limit input length
  const lead = {
    id: `lead_${Date.now()}`,
    name: name ? String(name).slice(0, MAX_NAME_LENGTH).trim() : null,
    phone: phoneClean,
    email: email ? String(email).slice(0, 100).trim() : null,
    interest: interest || 'general',
    source: 'chatbot',
    notes: notes ? String(notes).slice(0, MAX_NOTES_LENGTH).trim() : null,
    created_at: new Date().toISOString()
  };

  // Save
  try {
    const data = readLeads();
    data.leads.push(lead);
    writeLeads(data);
    console.log(`[LEAD] ${lead.id} - ${phone}`);
    res.status(201).json({ lead_id: lead.id, message: 'Cảm ơn! Team sẽ liên hệ bạn trong 24h' });
  } catch (err) {
    console.error('[ERROR]', err.message);
    res.status(500).json({ error: 'SAVE_FAILED', message: 'Lỗi hệ thống' });
  }
});

// GET /api/leads - List leads (optional: add API key check)
app.get('/api/leads', (req, res) => {
  try {
    const data = readLeads();
    res.json({ leads: data.leads, count: data.leads.length });
  } catch (err) {
    res.status(500).json({ error: 'READ_FAILED', message: 'Lỗi đọc dữ liệu' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Start
app.listen(PORT, () => {
  console.log(`🚀 Lead API running on http://localhost:${PORT}`);
  console.log(`   POST /api/leads  |  GET /api/leads  |  GET /health`);
});
