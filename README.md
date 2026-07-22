# Aura Weather Intelligence 🌌🧪

Aura Weather Intelligence is an advanced, high-fidelity meteorological analytics dashboard. Designed with a premium, glassmorphic **"Frosted Glass"** dark theme, it delivers real-time forecasts, interactive micro-climate trend charts, and deterministic, code-based hyper-local planning and safety recommendations.

The system features a 100% client-side React frontend powered by Vite, which makes it ideal for direct, zero-overhead deployments on static hosting platforms like **Cloudflare Pages**. It can also be optionally run via the included Express Node.js server.

---

## 🌟 Key Features

### 🔍 Global Autocomplete Search
* **Responsive Location Fetching:** Instantly queries the Open-Meteo Geocoding API with smart debouncing (400ms) to locate any city worldwide.
* **Persistent History Cache:** Saves your last five successful searches locally via `localStorage` for rapid, single-click recall.

### 🌡️ Real-Time Glassmorphic Bento Dashboard
* **Dynamic Meteorological Indicators:** Tracks core measurements including temperature, apparent feel, wind speed/direction, barometric pressure, precipitation depth, cloud cover, and daily maximum UV exposure.
* **Intelligent Threshold Alerts:** Dynamically flags active risk/danger conditions (e.g., severe heat warnings, freeze warnings, high wind advisories, and high UV indexes) using specific visual accents.

### 📊 Aura Climate Planning Hub
* **Deterministic Rule Engine:** Synthesizes actionable, multi-dimensional weather advice locally in-browser spanning apparel guidelines, commute safety warnings, and home/garden asset protection.
* **Forecast Summarization:** Programmatically interprets current weather codes, humidity ranges, and upcoming 7-day temperature differentials.
* **Trend Analysis:** Analyzes regional pressure shifts (high vs. low barometric zones) to model micro-climatic stability.

### 📈 Interactive Micro-Climate Visualizations
* **Hourly Trend Curve (24h):** High-precision Area Chart tracking physical temperature variations alongside apparent "Feels Like" projections.
* **Daily Range Trend (7d):** Line Chart plotting day-by-day maximum and minimum thermal peaks.
* **Precipitation Probability (24h):** Bar Chart visualizing hourly rainfall or snowfall probability from 0% to 100%.

---

## 🛠️ Technology Stack

* **Frontend Framework:** React 18 + Vite + TypeScript (Tailwind CSS, Lucide Icons)
* **Data Visualization:** Recharts + D3-shape curves
* **Meteorology Services:** Open-Meteo Global Forecasting Suite
* **Deployment Friendly:** 100% static asset generation, fully compatible with **Cloudflare Pages**, GitHub Pages, or Vercel out of the box.

---

## 🚀 Quick Start Guide

### 1. Local Development
Run the development environment using npm:
```bash
# Install dependencies
npm install

# Run the local Vite dev server
npm run dev
```

### 2. Static Production Build
Compile the application into highly optimized, static HTML, CSS, and JS files:
```bash
# Build the production assets
npm run build
```
This output is placed inside the `/dist` directory and is ready to be hosted on any static file provider.

---

## 📂 Project Architecture

```
├── package.json              # Script automation & dependency manifest
├── src/
│   ├── App.tsx               # Main Dashboard orchestration & State Synchronization
│   ├── main.tsx              # React mounting entry point
│   ├── types.ts              # Strongly typed Meteorological & Geocoding interfaces
│   ├── index.css             # Tailwind style sheets & Custom Display Font variables
│   ├── utils/
│   │   ├── weatherUtils.ts         # WMO Weather Interpretation Code (WW) to Lucide icon mapping
│   │   └── recommendationEngine.ts # Programmatic deterministic local recommendations engine
│   └── components/
│       ├── CitySearch.tsx       # Geocoding autocomplete & Local History controls
│       ├── CurrentWeather.tsx   # Glassmorphic current climate bento panel
│       ├── ForecastSection.tsx  # Collapsible 7-day detail forecast matrices
│       ├── WeatherCharts.tsx    # Recharts rendering engine for climate trends
│       └── PlanningInsights.tsx # Climate planning dashboard display & skeleton loader
```

---

## ☁️ Cloudflare Pages Deployment Settings
To deploy this application to **Cloudflare Pages**:
1. Connect your GitHub repository containing this codebase.
2. Configure the Build settings as follows:
   * **Framework Preset:** `Vite` (or `None`)
   * **Build command:** `npm run build`
   * **Build output directory:** `dist`
3. Click **Save and Deploy**. No environment variables or API keys are required!
