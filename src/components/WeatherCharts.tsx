import { useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
  LineChart,
  Line,
} from "recharts";
import { WeatherData } from "../types";
import { Calendar, Clock, CloudRain } from "lucide-react";

interface WeatherChartsProps {
  weather: WeatherData;
}

export default function WeatherCharts({ weather }: WeatherChartsProps) {
  const [activeTab, setActiveTab] = useState<"hourly" | "daily" | "precip">("hourly");

  // Prepare hourly data (first 24 entries)
  const hourlyData = weather.hourly.time.slice(0, 24).map((timeStr, idx) => {
    const date = new Date(timeStr);
    const hourLabel = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return {
      hour: hourLabel,
      temp: Math.round(weather.hourly.temperature_2m[idx]),
      apparentTemp: Math.round(weather.hourly.apparent_temperature[idx]),
      precipProb: weather.hourly.precipitation_probability[idx],
    };
  });

  // Prepare daily data (7 entries)
  const dailyData = weather.daily.time.map((timeStr, idx) => {
    const date = new Date(timeStr);
    const dayLabel = date.toLocaleDateString("en-US", { weekday: "short" });
    return {
      day: dayLabel,
      maxTemp: Math.round(weather.daily.temperature_2m_max[idx]),
      minTemp: Math.round(weather.daily.temperature_2m_min[idx]),
      precipSum: weather.daily.precipitation_sum[idx],
    };
  });

  // Custom tooltip for styled hover cards
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950/95 border border-white/10 p-3.5 rounded-xl shadow-2xl text-white text-xs backdrop-blur-xl">
          <p className="font-extrabold border-b border-white/10 pb-1 mb-1 font-mono tracking-wider text-indigo-300">{label}</p>
          {payload.map((pld: any) => (
            <p key={pld.name} className="flex items-center justify-between space-x-4 mt-0.5 font-mono">
              <span style={{ color: pld.color }} className="font-semibold">{pld.name}:</span>
              <span className="font-black">{pld.value}{pld.unit || ""}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[28px] p-6 shadow-xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/50">
            Regional Insights & Trends
          </h3>
          <p className="text-xs text-white/40 mt-1">
            Interactive analytical charts for hourly and daily climate transitions
          </p>
        </div>

        {/* Tab Controls */}
        <div className="inline-flex p-1 bg-white/5 border border-white/5 rounded-xl max-w-max self-start md:self-auto backdrop-blur-md">
          <button
            onClick={() => setActiveTab("hourly")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === "hourly"
                ? "bg-white/10 text-blue-400 border border-white/10 shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Hourly Trend</span>
          </button>
          <button
            onClick={() => setActiveTab("daily")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === "daily"
                ? "bg-white/10 text-indigo-400 border border-white/10 shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Daily Range</span>
          </button>
          <button
            onClick={() => setActiveTab("precip")}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider transition-all flex items-center space-x-1.5 cursor-pointer ${
              activeTab === "precip"
                ? "bg-white/10 text-cyan-400 border border-white/10 shadow-sm"
                : "text-white/60 hover:text-white"
            }`}
          >
            <CloudRain className="h-3.5 w-3.5" />
            <span>Precipitation</span>
          </button>
        </div>
      </div>

      {/* Chart container */}
      <div className="h-[320px] w-full" id="chart-stage">
        {activeTab === "hourly" && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="apparentGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#818cf8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#818cf8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
              <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} unit="°" />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="temp"
                name="Temperature"
                unit="°C"
                stroke="#60a5fa"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#tempGradient)"
              />
              <Area
                type="monotone"
                dataKey="apparentTemp"
                name="Feels Like"
                unit="°C"
                stroke="#818cf8"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fillOpacity={1}
                fill="url(#apparentGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {activeTab === "daily" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
              <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} unit="°" />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="maxTemp"
                name="Max Temp"
                unit="°C"
                stroke="#f97316"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: "#020617" }}
              />
              <Line
                type="monotone"
                dataKey="minTemp"
                name="Min Temp"
                unit="°C"
                stroke="#60a5fa"
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: "#020617" }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeTab === "precip" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255, 255, 255, 0.05)" />
              <XAxis dataKey="hour" tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 10 }} unit="%" domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="precipProb"
                name="Rain Probability"
                unit="%"
                fill="#3b82f6"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
