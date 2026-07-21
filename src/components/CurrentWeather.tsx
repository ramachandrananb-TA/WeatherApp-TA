import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Gauge, 
  Sun, 
  CloudRain, 
  Eye, 
  Compass, 
  MapPin, 
  Calendar 
} from "lucide-react";
import { WeatherData, GeocodingResult } from "../types";
import { getWeatherCondition } from "../utils/weatherUtils";

interface CurrentWeatherProps {
  weather: WeatherData;
  city: GeocodingResult;
}

export default function CurrentWeather({ weather, city }: CurrentWeatherProps) {
  const current = weather.current;
  const isDay = current.is_day === 1;
  const condition = getWeatherCondition(current.weather_code, isDay);
  const IconComponent = condition.icon;

  // Format current date
  const formattedDate = new Date(current.time).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  // Calculate wind direction text
  const getWindDirectionText = (degrees: number) => {
    const sectors = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
    const index = Math.round(((degrees % 360) / 22.5)) % 16;
    return sectors[index];
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Primary Current Weather Display (Hero Card) */}
      <div className="lg:col-span-1 bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[32px] p-8 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] relative overflow-hidden flex flex-col justify-between min-h-[340px] transition-all text-white">
        {/* Glowing Decorative Background Circle */}
        <div className="absolute -right-10 -top-10 w-44 h-44 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 w-44 h-44 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div>
          {/* City Name and Metadata */}
          <div className="flex items-start justify-between relative z-10">
            <div>
              <div className="flex items-center space-x-2 text-white mb-1">
                <MapPin className="h-5 w-5 text-blue-400" />
                <h2 className="text-2xl font-black tracking-tight font-display">{city.name}</h2>
              </div>
              <p className="text-white/60 text-xs font-semibold uppercase tracking-widest">
                {city.admin1 ? `${city.admin1}, ` : ""}{city.country}
              </p>
            </div>
            {/* Elevation Badge */}
            {city.elevation !== undefined && (
              <span className="text-[10px] bg-white/10 border border-white/10 backdrop-blur-md px-2.5 py-1 rounded-full text-white/80 font-mono tracking-widest font-bold">
                {Math.round(city.elevation)}M ALT
              </span>
            )}
          </div>

          {/* Condition Icon and Label */}
          <div className="flex items-center space-x-6 mt-10 relative z-10">
            <div className="p-4 bg-white/10 border border-white/10 rounded-2xl backdrop-blur-md shadow-lg">
              <IconComponent className="h-14 w-14 text-blue-400 drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]" />
            </div>
            <div>
              <p className="text-6xl font-black tracking-tighter text-white">
                {Math.round(current.temperature_2m)}°<span className="text-3xl align-top font-light text-white/50">C</span>
              </p>
              <div className="mt-1.5 flex items-center">
                <span className="px-2.5 py-0.5 bg-blue-500/20 border border-blue-400/30 rounded-full text-[9px] uppercase tracking-widest font-extrabold text-blue-300">
                  {condition.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Extra Bottom Info */}
        <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-[9px] text-white/40 block uppercase font-bold tracking-widest mb-0.5">Feels Like</span>
              <span className="text-lg font-black text-white">{Math.round(current.apparent_temperature)}°C</span>
            </div>
            <div>
              <span className="text-[9px] text-white/40 block uppercase font-bold tracking-widest mb-0.5">Local Time</span>
              <span className="text-sm font-semibold text-blue-300 truncate block">
                {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
              </span>
            </div>
          </div>
          <div className="mt-5 flex items-center text-white/50 space-x-1.5 text-xs font-mono tracking-wider">
            <Calendar className="h-3.5 w-3.5 text-blue-400/70" />
            <span>{formattedDate.toUpperCase()}</span>
          </div>
        </div>
      </div>

      {/* Climate Parameters & Bento Grid details */}
      <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-4">
        {/* Humidity Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md shadow-lg hover:border-white/20 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Humidity</span>
            <div className="p-2 bg-white/10 text-blue-400 border border-white/15 rounded-xl group-hover:scale-105 transition-transform">
              <Droplets className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-white">{current.relative_humidity_2m}%</p>
            <p className="text-[10px] text-blue-300 font-bold uppercase tracking-wider mt-2.5">
              {current.relative_humidity_2m < 40 ? "• DRY AIR" : current.relative_humidity_2m > 70 ? "• HUMID/STICKY" : "• COMFORTABLE"}
            </p>
          </div>
        </div>

        {/* Wind Speed & Direction Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md shadow-lg hover:border-white/20 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Wind Speed</span>
            <div className="p-2 bg-white/10 text-indigo-400 border border-white/15 rounded-xl group-hover:scale-105 transition-transform">
              <Wind className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-white">
              {current.wind_speed_10m} <span className="text-xs font-normal text-white/50">km/h</span>
            </p>
            <div className="flex items-center space-x-1.5 mt-2.5 text-[10px] text-indigo-300 font-bold uppercase tracking-wider">
              <Compass className="h-3.5 w-3.5 text-indigo-400" />
              <span>{getWindDirectionText(current.wind_direction_10m)} DIR</span>
            </div>
          </div>
        </div>

        {/* Pressure Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md shadow-lg hover:border-white/20 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Barometer</span>
            <div className="p-2 bg-white/10 text-emerald-400 border border-white/15 rounded-xl group-hover:scale-105 transition-transform">
              <Gauge className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-white">
              {Math.round(current.pressure_msl)} <span className="text-xs font-normal text-white/50">hPa</span>
            </p>
            <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-wider mt-2.5">
              {current.pressure_msl > 1013 ? "• HIGH PRESSURE" : "• LOW PRESSURE"}
            </p>
          </div>
        </div>

        {/* Rain / Precipitation Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md shadow-lg hover:border-white/20 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Rainfall</span>
            <div className="p-2 bg-white/10 text-cyan-400 border border-white/15 rounded-xl group-hover:scale-105 transition-transform">
              <CloudRain className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-white">
              {current.precipitation} <span className="text-xs font-normal text-white/50">mm</span>
            </p>
            <p className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider mt-2.5">
              {current.precipitation > 0 ? "• ACTIVE RAIN" : "• DRY CONDITIONS"}
            </p>
          </div>
        </div>

        {/* UV Index (Max of Today) Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md shadow-lg hover:border-white/20 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">UV Index</span>
            <div className="p-2 bg-white/10 text-amber-400 border border-white/15 rounded-xl group-hover:scale-105 transition-transform">
              <Sun className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-white">
              {weather.daily.uv_index_max[0]} <span className="text-xs font-normal text-white/50">/ 11</span>
            </p>
            <p className="text-[10px] text-amber-300 font-bold uppercase tracking-wider mt-2.5">
              {weather.daily.uv_index_max[0] >= 6 ? "• HIGH EXPOSURE" : "• LOW RISK"}
            </p>
          </div>
        </div>

        {/* Cloud Cover Card */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-2xl flex flex-col justify-between backdrop-blur-md shadow-lg hover:border-white/20 transition-all group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Cloud Cover</span>
            <div className="p-2 bg-white/10 text-slate-300 border border-white/15 rounded-xl group-hover:scale-105 transition-transform">
              <Eye className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-2xl font-black text-white">{current.cloud_cover}%</p>
            <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wider mt-2.5">
              {current.cloud_cover > 70 ? "• OVERCAST" : current.cloud_cover > 30 ? "• PARTIAL SKY" : "• CLEAR SKY"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
