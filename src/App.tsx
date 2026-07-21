import React, { useState, useEffect } from "react";
import { 
  CloudSun, 
  Moon, 
  Sun, 
  RefreshCw, 
  AlertCircle, 
  MapPin, 
  Cpu, 
  Heart,
  TrendingUp,
  BrainCircuit,
  Info
} from "lucide-react";
import CitySearch from "./components/CitySearch";
import CurrentWeather from "./components/CurrentWeather";
import ForecastSection from "./components/ForecastSection";
import WeatherCharts from "./components/WeatherCharts";
import PlanningInsights from "./components/PlanningInsights";
import { GeocodingResult, WeatherData, WeatherRecommendations } from "./types";

// Default City: Tokyo, Japan
const DEFAULT_CITY: GeocodingResult = {
  id: 1850147,
  name: "Tokyo",
  latitude: 35.6895,
  longitude: 139.6917,
  country: "Japan",
  admin1: "Tokyo",
  country_code: "JP",
  elevation: 44,
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState<GeocodingResult>(DEFAULT_CITY);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [recommendations, setRecommendations] = useState<WeatherRecommendations | null>(null);
  const [isDark, setIsDark] = useState<boolean>(true); // Default to dark for premium frosted look
  
  // Loading states
  const [isWeatherLoading, setIsWeatherLoading] = useState<boolean>(false);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  
  // Error states
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  // Auto-detect system preference or stick to true for night-mode glass
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  // Update dark mode class on wrapper
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  // Main Weather Fetcher
  const fetchWeather = async (city: GeocodingResult) => {
    setIsWeatherLoading(true);
    setWeatherError(null);
    setWeatherData(null);
    setRecommendations(null);
    setAiError(null);

    try {
      const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,pressure_msl,wind_speed_10m,uv_index&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto`;
      
      const res = await fetch(forecastUrl);
      if (!res.ok) {
        throw new Error(`Failed to load weather forecast metrics (Status ${res.status})`);
      }
      
      const data: WeatherData = await res.json();
      setWeatherData(data);
      
      // Immediately trigger AI recommendations once we have forecast data
      fetchAiRecommendations(data, city.name);
    } catch (err: any) {
      console.error(err);
      setWeatherError(err.message || "An unexpected error occurred while fetching meteorology data.");
    } finally {
      setIsWeatherLoading(false);
    }
  };

  // AI recommendations fetcher via Express API Route
  const fetchAiRecommendations = async (weather: WeatherData, cityName: string) => {
    setIsAiLoading(true);
    setAiError(null);
    try {
      const reducedWeather = {
        latitude: weather.latitude,
        longitude: weather.longitude,
        timezone: weather.timezone,
        current: weather.current,
        daily: weather.daily,
        hourly_summary_24h: {
          temperature_2m: weather.hourly.temperature_2m.slice(0, 24),
          precipitation_probability: weather.hourly.precipitation_probability.slice(0, 24),
          weather_code: weather.hourly.weather_code.slice(0, 24),
        }
      };

      const res = await fetch("/api/recommendations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          weatherData: reducedWeather,
          city: cityName,
        }),
      });

      if (!res.ok) {
        throw new Error(`AI recommendation engine responded with status ${res.status}`);
      }

      const aiData: WeatherRecommendations = await res.json();
      setRecommendations(aiData);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || "Unable to load intelligence advice.");
    } finally {
      setIsAiLoading(false);
    }
  };

  // Trigger fetch on mount or city select
  useEffect(() => {
    fetchWeather(selectedCity);
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 font-sans overflow-x-hidden relative transition-colors duration-300 pb-12">
      {/* Background Mesh Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-900/30 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Header Bar */}
      <header className="sticky top-0 z-40 bg-slate-950/40 backdrop-blur-xl border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl flex items-center justify-center">
              <div className="w-5 h-5 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.6)]"></div>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight uppercase italic text-white font-display">
                Aura Weather <span className="text-blue-400 font-light">Intelligence</span>
              </h1>
              <p className="text-[9px] text-blue-400/80 font-bold uppercase tracking-widest -mt-0.5">
                METEO-SAT ANALYTICAL ENGINE
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[10px] font-medium text-white/60 tracking-widest uppercase">Global Network: Active</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></div>
            </div>

            {/* Sync Button */}
            <button
              onClick={() => fetchWeather(selectedCity)}
              disabled={isWeatherLoading}
              className="p-2.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white rounded-xl border border-white/10 backdrop-blur-md transition-colors cursor-pointer"
              title="Refresh Forecast Data"
            >
              <RefreshCw className={`h-4 w-4 ${isWeatherLoading ? "animate-spin" : ""}`} />
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2.5 bg-white/5 hover:bg-white/10 text-white/80 hover:text-white rounded-xl border border-white/10 backdrop-blur-md transition-colors cursor-pointer"
              title={isDark ? "Activate Light/Standard Mode" : "Activate Dark Frosted Mode"}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative space-y-8 z-10">
        
        {/* City Search Block */}
        <section className="space-y-3">
          <CitySearch 
            onSelectCity={(city) => setSelectedCity(city)} 
            isLoading={isWeatherLoading} 
          />
        </section>

        {/* Error State Banner */}
        {weatherError && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4 flex items-start space-x-3 text-rose-200 max-w-2xl mx-auto backdrop-blur-md">
            <AlertCircle className="h-5 w-5 text-rose-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-bold text-sm">Failed to retrieve Climate Data</h4>
              <p className="text-xs mt-1 text-rose-300 font-medium">{weatherError}</p>
            </div>
          </div>
        )}

        {/* Main Content Layout Grid */}
        {weatherData && (
          <div className="space-y-8 animate-in fade-in duration-500">
            {/* 1. Real-time Dashboard Panel */}
            <section className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/60">
                  Live Meteorological Coordinates
                </h3>
              </div>
              <CurrentWeather weather={weatherData} city={selectedCity} />
            </section>

            {/* 2. Intelligence & Analytics Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column: AI Recommendations */}
              <section className="lg:col-span-2 space-y-8">
                <PlanningInsights 
                  recommendations={recommendations} 
                  isLoading={isAiLoading} 
                  error={aiError} 
                />
                
                {/* Visual Analytics */}
                <WeatherCharts weather={weatherData} />
              </section>

              {/* Right Column: 7-Day Forecast & Trends */}
              <section className="lg:col-span-1">
                <ForecastSection weather={weatherData} />
              </section>
            </div>
          </div>
        )}

        {/* Global Loading Dashboard */}
        {isWeatherLoading && !weatherData && (
          <div className="py-24 text-center space-y-4">
            <div className="inline-flex p-4 bg-white/5 rounded-3xl text-blue-400 animate-spin border border-white/10 backdrop-blur-xl">
              <RefreshCw className="h-8 w-8" />
            </div>
            <div>
              <p className="text-base font-bold text-white">
                Contacting Open-Meteo Meteorological Servers...
              </p>
              <p className="text-xs text-white/50 mt-1">
                Parsing physical curves, wind directions, and cloud covers
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Simple accessible Footer */}
      <footer className="border-t border-white/5 py-8 bg-slate-950/20 backdrop-blur-sm mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
          <div className="flex items-center justify-center space-x-2 text-[10px] text-white/40 font-mono uppercase tracking-widest">
            <Cpu className="h-3.5 w-3.5" />
            <span>Open-Meteo free API</span>
            <span>•</span>
            <BrainCircuit className="h-3.5 w-3.5" />
            <span>Gemini 3.5 AI Core</span>
            <span>•</span>
            <span>METEO-SAT ENGINE v4.2.1</span>
          </div>
          <p className="text-[9px] text-white/30 font-medium max-w-xl mx-auto leading-relaxed">
            Aura Weather Intelligence is designed with desktop-first precision, accessibility guidelines, and glassmorphic micro-climatic rendering.
          </p>
        </div>
      </footer>
    </div>
  );
}
