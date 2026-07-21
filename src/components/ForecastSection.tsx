import { useState } from "react";
import { 
  ChevronDown, 
  ChevronUp, 
  Sun, 
  Sunset, 
  Sunrise, 
  Wind, 
  CloudRain, 
  Award 
} from "lucide-react";
import { WeatherData } from "../types";
import { getWeatherCondition } from "../utils/weatherUtils";

interface ForecastSectionProps {
  weather: WeatherData;
}

export default function ForecastSection({ weather }: ForecastSectionProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0); // First card open by default
  const daily = weather.daily;

  const formatDate = (dateStr: string, index: number) => {
    if (index === 0) return "Today";
    if (index === 1) return "Tomorrow";
    
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold uppercase tracking-widest text-white/50">
          7-Day Climate Outlook
        </h3>
        <span className="text-[10px] text-white/40 font-mono tracking-wider">
          Click card to expand metrics
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {daily.time.map((timeStr, index) => {
          const code = daily.weather_code[index];
          const condition = getWeatherCondition(code, true);
          const IconComponent = condition.icon;
          const isExpanded = expandedIndex === index;

          const tempMax = Math.round(daily.temperature_2m_max[index]);
          const tempMin = Math.round(daily.temperature_2m_min[index]);
          const precProb = daily.precipitation_probability_max[index];
          const precSum = daily.precipitation_sum[index];

          return (
            <div 
              key={timeStr}
              className={`border overflow-hidden transition-all duration-300 rounded-[20px] ${
                isExpanded 
                  ? "bg-white/10 border-white/20 shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]" 
                  : "bg-white/5 border-white/10 hover:border-white/15 hover:bg-white/10 shadow-md"
              }`}
            >
              {/* Summary Row */}
              <button
                onClick={() => toggleExpand(index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                aria-expanded={isExpanded}
              >
                <div className="flex items-center space-x-4 md:space-x-6 flex-1 min-w-0">
                  {/* Date Column */}
                  <div className="w-24 md:w-28 flex-shrink-0">
                    <p className="font-extrabold text-white text-sm truncate">
                      {formatDate(timeStr, index).toUpperCase()}
                    </p>
                    <p className="text-[10px] text-white/40 font-mono tracking-wider mt-0.5">
                      {timeStr}
                    </p>
                  </div>

                  {/* Weather Icon & Description */}
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-blue-400">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-bold text-white/80 truncate hidden sm:inline tracking-wide">
                      {condition.label.toUpperCase()}
                    </span>
                  </div>

                  {/* Precipitation Probability */}
                  <div className="text-right w-16 md:w-24 flex-shrink-0">
                    {precProb > 0 ? (
                      <div>
                        <span className="text-xs text-blue-400 font-extrabold block">
                          {precProb}%
                        </span>
                        <span className="text-[9px] text-white/40 font-mono uppercase tracking-wider block mt-0.5">
                          Rain
                        </span>
                      </div>
                    ) : (
                      <span className="text-[10px] text-white/30 font-bold uppercase tracking-widest">
                        Dry
                      </span>
                    )}
                  </div>

                  {/* High/Low Temperature */}
                  <div className="flex items-center space-x-2.5 text-right w-20 md:w-24 flex-shrink-0 justify-end">
                    <span className="font-black text-white text-sm">
                      {tempMax}°
                    </span>
                    <span className="text-xs font-bold text-white/40">
                      {tempMin}°
                    </span>
                  </div>
                </div>

                <div className="ml-4 pl-4 border-l border-white/10 text-white/40">
                  {isExpanded ? (
                    <ChevronUp className="h-4.5 w-4.5" />
                  ) : (
                    <ChevronDown className="h-4.5 w-4.5" />
                  )}
                </div>
              </button>

              {/* Expandable Detail Section */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-white/5 grid grid-cols-2 sm:grid-cols-4 gap-3.5 animate-in fade-in slide-in-from-top-1 duration-200">
                  {/* Sunrise & Sunset */}
                  <div className="space-y-2.5 bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest block">Astronomy</span>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1.5 text-xs text-white/70 font-semibold">
                        <Sunrise className="h-3.5 w-3.5 text-amber-400" />
                        <span>SR: {new Date(daily.sunrise[index]).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-xs text-white/70 font-semibold">
                        <Sunset className="h-3.5 w-3.5 text-orange-400" />
                        <span>SS: {new Date(daily.sunset[index]).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                      </div>
                    </div>
                  </div>

                  {/* Temperature range */}
                  <div className="space-y-2.5 bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest block">Feels Like</span>
                    <div className="text-xs text-white/70 font-semibold space-y-1">
                      <p>Max: <span className="font-extrabold text-white">{Math.round(daily.apparent_temperature_max[index])}°C</span></p>
                      <p>Min: <span className="font-extrabold text-white">{Math.round(daily.apparent_temperature_min[index])}°C</span></p>
                    </div>
                  </div>

                  {/* Wind stats */}
                  <div className="space-y-2.5 bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest block">Max Wind</span>
                    <div className="flex items-center space-x-2 text-xs font-bold text-white/80 mt-1">
                      <Wind className="h-4 w-4 text-sky-400" />
                      <span>{daily.wind_speed_10m_max[index]} km/h</span>
                    </div>
                  </div>

                  {/* Rain sum */}
                  <div className="space-y-2.5 bg-white/5 p-3.5 rounded-xl border border-white/5">
                    <span className="text-[9px] font-bold text-indigo-300 uppercase tracking-widest block">Precipitation</span>
                    <div className="flex items-center space-x-2 text-xs font-bold text-white/80 mt-1">
                      <CloudRain className="h-4 w-4 text-blue-400" />
                      <span>{precSum > 0 ? `${precSum} mm` : "None"}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
