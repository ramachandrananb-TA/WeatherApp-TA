# Aura Weather Intelligence 🌌🧪

Aura Weather Intelligence is a full-stack, state-of-the-art meteorological analytics application. Designed with a premium **"Frosted Glass"** dark theme, it delivers high-fidelity real-time forecasts, interactive micro-climate visualizations, and AI-powered hyper-local activity planning recommendations.

The system uses a robust React front end powered by Vite, coupled with an Express middle-tier server proxy that handles API credentials securely and leverages Google Gemini AI for advanced meteorological interpretation.

---

## 🌟 Key Features

### 🔍 Global Autocomplete Search
* **Responsive Location Fetching:** Instantly queries the Open-Meteo Geocoding API with smart debouncing (400ms) to locate any city worldwide.
* **Persistent History Cache:** Saves your last five successful searches locally via `localStorage` for rapid single-click recalibration.

### 🌡️ Real-Time Glassmorphic Bento Dashboard
* **Dynamic Meteorological Indicators:** Tracks core measurements including temperature, apparent feel, wind speed/direction, barometric pressure, precipitation depth, cloud cover, and daily maximum UV exposure.
* **Intelligent Threshold Alerts:** Dynamically signals active danger/risk markers (e.g., advising sunscreen application if the UV index exceeds 6).

### 🧠 Gemini-Powered Climate Planning Hub
* **Automated Weather Summarization:** Distills complex, multi-day forecasting tables into an elegant, high-level structural assessment.
* **Activity & Travel Suitability:** Synthesizes actionable advice spanning apparel recommendations, commute safety, home/garden protection, and outdoor exercises.
* **Trend Analysis:** Highlights anomalies comparing regional micro-climates to multi-year moving averages.

### 📈 Interactive Micro-Climate Visualizations
* **Hourly Trend Curve (24h):** High-precision Area Chart tracking physical temperature variations alongside apparent "Feels Like" projections.
* **Daily Range Trend (7d):** Line Chart plotting day-by-day maximum and minimum thermal peaks.
* **Precipitation Probability (24h):** Bar Chart visualizing hourly rainfall or snowfall probability from 0% to 100%.

---

## 🛠️ Technology Stack

* **Frontend Framework:** React 18 + Vite (Tailwind CSS, Lucide Icons)
* **Backend Runtime:** Node.js + Express (TSX Dev / CommonJS Production bundler)
* **AI Engine:** Google GenAI SDK (`gemini-3.5-flash`)
* **Data Visualization:** Recharts + D3-shape curves
* **Meteorology Services:** Open-Meteo Global Forecasting Suite

---

## 🚀 Quick Start Guide

### 1. Environment Configuration
Create a `.env` file in the root directory and add your Google Gemini API Key. (Refer to `.env.example` for reference):
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 2. Development Mode
Run the development environment. The server boots automatically on port `3000` using `tsx`:
```bash
npm run dev
```

### 3. Production Build & Execution
Bundle the React app and compile the Express server into a highly optimized, self-contained standalone CommonJS file:
```bash
# Build both frontend static assets and server.cjs
npm run build

# Start the optimized Node server
npm run start
```

---

## 📂 Project Architecture

```
├── server.ts                 # Express Server Entry (Vite development middleware & Gemini API proxy)
├── package.json              # Script automation & dependency manifest
├── src/
│   ├── App.tsx               # Main Dashboard orchestration & State Synchronization
│   ├── main.tsx              # React mounting entry point
│   ├── types.ts              # Strongly typed Meteorological & Geocoding interfaces
│   ├── index.css             # Tailwind style sheets & Custom Display Font variables
│   ├── utils/
│   │   └── weatherUtils.ts   # WMO Weather Interpretation Code (WW) to Lucide icon map
│   └── components/
│       ├── CitySearch.tsx       # Geocoding autocomplete & Local History controls
│       ├── CurrentWeather.tsx   # Glassmorphic current climate bento panel
│       ├── ForecastSection.tsx  # Collapsible 7-day detail forecast matrices
│       ├── WeatherCharts.tsx    # Recharts rendering engine for climate trends
│       └── PlanningInsights.tsx # Gemini advice display & skeleton loader
```

---

## 🔐 API Key Security
To prevent browser leak hazards, the application employs a proxy pattern. The Gemini API key remains purely server-side. In development and production, the UI calls `/api/recommendations`, which forwards structured weather logs safely to the backend LLM orchestrator.
