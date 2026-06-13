# 🌱 Krishi Mitra — AI Agricultural Assistant (v5)

A production-grade, full-stack multilingual (Telugu/English) AI farming assistant built with React.js + Node.js + MongoDB.

---

## 🚀 Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env    # add MongoDB URI (optional)
npm run dev             # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
npm start               # runs on http://localhost:3000
```

> **Note:** Works without MongoDB — falls back to in-memory storage automatically.

---

## ✨ Complete Feature List (39 files, 10 tabs)

### 🤖 AI Chat
- Rule-based NLP engine — no API key needed
- Auto-detects Telugu/English
- Conversation memory (last 6 messages)
- Farmer profile context injection
- Follow-up question support ("what are the disadvantages?", "its pests?")

### 🌾 Crops (15 crops)
- Rice, Cotton, Groundnut, Chilli, Tomato, Maize, Onion, Turmeric, Banana, Sugarcane, Okra, Sorghum, Mango, Soybean, Sunflower
- Full Telugu names, descriptions, pest management, fertilizer schedules

### 📸 Disease Scanner
- Upload leaf photo + describe symptoms
- Diagnoses 7 disease types with severity rating
- Treatment + prevention advice in Telugu/English

### 📅 Crop Calendar
- Month-by-month sowing, fertilizer, pest watch & harvest schedule
- "This Month" alert showing current tasks
- Filter by crop

### 🏛️ Government Schemes
- PM-KISAN, PMFBY, KCC, Soil Health Card, PMKSY, YSR Rythu Bharosa, NHM
- Eligibility, documents, how-to-apply in Telugu/English
- Direct links to official websites

### 📊 Yield Calculator
- Land size (acres/hectares/guntas/cents)
- Soil quality + irrigation type adjustments
- Revenue, cost breakdown, profit estimate
- Works offline (local fallback)

### 🌤️ Weather
- Real-time weather by city or GPS
- Farming-specific advice based on conditions
- Seasonal advisory with crop recommendations
- Free API key support (OpenWeatherMap)

### 📈 Price Trends
- Interactive SVG charts for 8 crops
- 12-month price history with MSP reference line
- Hover tooltips, price change %, forecasts
- Mini charts for all crops overview

### 🔄 Crop Rotation Planner
- Select last season's crop → AI recommendations
- Match score (0-100%) with color bar
- "Avoid" list with reasons
- Auto 3-year rotation plan

### 👤 Farmer Profile + AI Memory
- Save name, district, land, soil, irrigation, crops
- Profile completion bar
- AI automatically uses your context in every chat
- Saved tips tab

### 🎤 Voice Input
- Browser Web Speech API
- Telugu (te-IN) + English (en-IN) support
- Auto-sends on recognition

### 📄 Export PDF
- Download full chat as styled HTML report
- Print button
- Includes date, farmer name, formatted AI responses

### 📱 PWA (Installable App)
- Service worker with offline caching
- Install prompt on mobile/desktop
- Splash screen on launch
- Works offline for cached content

### 🌙 Dark Mode
- Toggle in sidebar
- Remembers preference
- Auto-detects system preference
- Full CSS variable coverage

### 🎯 Onboarding Tour
- 9-step animated modal for new users
- Auto-shows on first login
- Restart anytime from sidebar
- Full Telugu translation

---

## 🗂️ Project Structure

```
agri-assistant/
├── backend/
│   ├── server.js
│   ├── config/db.js
│   ├── data/
│   │   ├── cropData.js       ← 15 crops with full data
│   │   └── aiEngine.js       ← Rule-based NLP + context memory
│   ├── models/               ← User, ChatSession, Crop
│   ├── routes/               ← auth, chat, crops, weather, calculator, history
│   └── middleware/auth.js
└── frontend/
    ├── public/
    │   ├── manifest.json     ← PWA manifest
    │   └── sw.js             ← Service worker
    └── src/
        ├── App.js
        ├── pages/            ← 10 pages
        ├── components/       ← 9 components
        └── services/         ← api.js, theme.js
```

---

## 📡 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| POST | /api/auth/register | Register |
| POST | /api/auth/login | Login |
| POST | /api/auth/guest | Guest access |
| POST | /api/chat | AI chat (context-aware) |
| GET | /api/chat/:id | Session history |
| GET | /api/crops | All crops |
| GET | /api/crops/:name | Crop details |
| GET | /api/weather/advisory | Seasonal advisory |
| GET | /api/weather/current | Live weather |
| POST | /api/calculator/yield | Yield calculation |

---

## 🌐 Deployment

| Layer | Platform | Notes |
|-------|----------|-------|
| Frontend | Vercel | `vercel --prod` |
| Backend | Render | Connect GitHub |
| Database | MongoDB Atlas | Free M0 tier |

---

## 👩‍💻 Author

**Jahnavi Dasari** — B.Tech IT, SVCET Chittoor (2026)
- LinkedIn: [linkedin.com/in/jahnavi-dasari-a6b332266](https://linkedin.com/in/jahnavi-dasari-a6b332266)
- GitHub: [github.com/jahnavi2005-abc](https://github.com/jahnavi2005-abc)
- Live Demo: [helpdesk-pro-omega.vercel.app](https://helpdesk-pro-omega.vercel.app)
