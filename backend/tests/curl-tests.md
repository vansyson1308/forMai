# Lead Collection API - Test Suite

## Quick Start

```bash
cd backend
npm install
npm start
```

---

## Test Cases

### 1. Health Check
```bash
curl -s http://localhost:3000/health
```
**Response:** `{"status":"ok","time":"2026-03-09T10:00:00.000Z"}`

---

### 2. Valid Lead (Full)
```bash
curl -s -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Nguyễn Văn A","phone":"0368483689","email":"a@email.com","interest":"coworking"}'
```
**Response:** `{"lead_id":"lead_1709976000000","message":"Cảm ơn! Team sẽ liên hệ bạn trong 24h"}`

---

### 3. Valid Lead (Phone Only)
```bash
curl -s -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"phone":"0912345678"}'
```
**Response:** `{"lead_id":"lead_1709976001000","message":"Cảm ơn! Team sẽ liên hệ bạn trong 24h"}`

---

### 4. Missing Phone → 400
```bash
curl -s -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"name":"Test"}'
```
**Response:** `{"error":"PHONE_REQUIRED","message":"Số điện thoại là bắt buộc"}`

---

### 5. Invalid Phone (Short) → 400
```bash
curl -s -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"phone":"123"}'
```
**Response:** `{"error":"INVALID_PHONE","message":"Số điện thoại không hợp lệ"}`

---

### 6. Invalid Email → 400
```bash
curl -s -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{"phone":"0368483689","email":"not-an-email"}'
```
**Response:** `{"error":"INVALID_EMAIL","message":"Email không hợp lệ"}`

---

### 7. Get All Leads
```bash
curl -s http://localhost:3000/api/leads
```
**Response:** `{"leads":[...],"count":2}`

---

## Run All Tests
```bash
echo "=== Health ===" && curl -s localhost:3000/health
echo -e "\n=== Create Lead ===" && curl -s -X POST localhost:3000/api/leads -H "Content-Type: application/json" -d '{"phone":"0368483689","name":"Test"}'
echo -e "\n=== Missing Phone ===" && curl -s -X POST localhost:3000/api/leads -H "Content-Type: application/json" -d '{"name":"Test"}'
echo -e "\n=== Get All ===" && curl -s localhost:3000/api/leads
```

---

## Error Codes

| Code | Meaning |
|------|---------|
| PHONE_REQUIRED | Phone is required |
| INVALID_PHONE | Phone must be 10-11 digits |
| INVALID_EMAIL | Email format is wrong |
| SAVE_FAILED | Server error |
| READ_FAILED | Server error |
