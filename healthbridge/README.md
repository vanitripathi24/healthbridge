# 🩺 HealthBridge — Unified Physical & Mental Health Platform

![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)
![Built With](https://img.shields.io/badge/built%20with-HTML%20%7C%20CSS%20%7C%20JS%20%7C%20Node.js-blue)

> **HealthBridge** merges physical and mental health into one intelligent platform. Describe your symptoms, get AI-powered triage results, and find nearby specialists — all in one place.

---

## 🌟 Features

- 🤖 **AI Symptom Chatbot** — Conversational interface to describe physical & mental symptoms
- 🟢🟡🔴 **Smart Triage System** — Color-coded health alerts (Green / Yellow / Red)
- 🔍 **Possible Conditions** — Returns 3–4 likely conditions based on your symptoms
- 📍 **Nearby Doctors** — Recommends relevant specialists based on location & symptoms
- 🧠 **Mental + Physical Merged** — No more switching between apps
- 📱 **Responsive Design** — Works seamlessly on mobile and desktop
- 🔐 **Privacy First** — No data stored without consent

---

## 🚦 Triage Color System

| Color | Meaning | Action |
|-------|---------|--------|
| 🟢 **Green** | Health looks good — minor or no action needed | Self-care tips provided |
| 🟡 **Yellow** | Manageable, but needs attention soon | Book a consultation |
| 🔴 **Red** | Emergency — seek immediate help | Emergency contacts shown |

---

## 🖥️ Demo Screenshots

> *(Add screenshots of your running app here)*

---

## 🗂️ Project Structure

```
healthbridge/
├── public/
│   └── index.html          # Main app entry point
├── src/
│   ├── components/
│   │   ├── chatbot.js      # Chatbot UI logic
│   │   ├── triage.js       # Triage color engine
│   │   ├── results.js      # Conditions results display
│   │   └── doctors.js      # Nearby doctors finder
│   ├── pages/
│   │   ├── home.html       # Landing page
│   │   ├── chat.html       # Symptom chatbot page
│   │   └── results.html    # Results & triage page
│   ├── styles/
│   │   ├── main.css        # Global styles
│   │   ├── chatbot.css     # Chat UI styles
│   │   └── triage.css      # Triage badge styles
│   └── utils/
│       ├── symptomParser.js    # NLP symptom parsing
│       ├── locationHelper.js   # Geolocation & doctors API
│       └── apiClient.js        # API wrapper
├── api/
│   ├── server.js           # Node.js/Express backend
│   ├── routes/
│   │   ├── symptoms.js     # Symptom analysis route
│   │   └── doctors.js      # Nearby doctors route
│   └── services/
│       ├── aiService.js    # OpenAI / Claude API integration
│       └── mapsService.js  # Google Maps API integration
├── docs/
│   └── API.md              # API documentation
├── .env.example            # Environment variable template
├── package.json
└── README.md
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js + Express |
| AI/NLP | Claude API (Anthropic) / OpenAI GPT |
| Maps | Google Maps Places API |
| Hosting | Vercel / Render (recommended) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn
- API keys (see `.env.example`)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/healthbridge.git
cd healthbridge

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# → Fill in your API keys in .env

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔑 Environment Variables

```env
# .env.example
PORT=3000
ANTHROPIC_API_KEY=your_anthropic_key_here
GOOGLE_MAPS_API_KEY=your_google_maps_key_here
NODE_ENV=development
```

---

## 🤖 How the AI Chatbot Works

1. **User describes symptoms** in natural language (text input)
2. **Parser extracts** symptom keywords (physical + mental)
3. **AI model analyzes** and returns:
   - 3–4 possible conditions
   - Triage color (🟢🟡🔴)
   - Recommended specialist type
4. **Location API** finds nearby doctors/clinics
5. **Results displayed** with actionable next steps

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/symptoms/analyze` | Analyze symptoms, return conditions + triage |
| GET | `/api/doctors/nearby` | Get nearby doctors by location + specialty |
| GET | `/api/health` | Health check endpoint |

See [docs/API.md](docs/API.md) for full documentation.

---

## 🧪 Sample Symptom Input/Output

**Input:**
```json
{
  "symptoms": "I've had a headache for 3 days, feeling anxious, can't sleep, chest feels tight",
  "location": { "lat": 30.7333, "lng": 76.7794 }
}
```

**Output:**
```json
{
  "triage": "yellow",
  "conditions": [
    { "name": "Tension Headache + Anxiety Disorder", "probability": "High", "type": "mental-physical" },
    { "name": "Hypertension", "probability": "Moderate", "type": "physical" },
    { "name": "Generalized Anxiety Disorder", "probability": "Moderate", "type": "mental" },
    { "name": "Sleep Deprivation Syndrome", "probability": "Low-Moderate", "type": "physical" }
  ],
  "advice": "Your symptoms are manageable but need attention. Book a consultation within 2–3 days.",
  "specialists": ["General Physician", "Psychiatrist"],
  "nearby_doctors": [ ... ]
}
```

---

## 🗺️ Roadmap

- [x] Core chatbot UI
- [x] Triage color system
- [x] AI symptom analysis
- [x] Nearby doctor finder
- [ ] User accounts & history
- [ ] Telemedicine video call integration
- [ ] Medication reminders
- [ ] Mental health journal
- [ ] Multi-language support (Hindi, Punjabi, etc.)
- [ ] Wearable device integration

---

## 🤝 Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change.

```bash
# Fork → Clone → Branch → Commit → PR
git checkout -b feature/your-feature-name
```

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgements

- [Anthropic Claude API](https://anthropic.com) — AI symptom analysis
- [Google Maps Platform](https://developers.google.com/maps) — Doctor search
- WHO Mental Health guidelines — Triage criteria reference

---

<p align="center">Built with ❤️ to bridge the gap between physical and mental healthcare.</p>
