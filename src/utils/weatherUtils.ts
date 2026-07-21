import { 
  Sun, 
  CloudSun, 
  Cloud, 
  CloudRain, 
  CloudDrizzle, 
  CloudFog, 
  CloudLightning, 
  CloudSnow, 
  Snowflake, 
  HelpCircle 
} from "lucide-react";

export interface WeatherCondition {
  label: string;
  icon: any; // Lucide Component
  bgClass: string; // Gradient bg class for current weather cards
  textClass: string;
}

export function getWeatherCondition(code: number, isDay: boolean = true): WeatherCondition {
  // WMO weather interpretation codes (WW)
  switch (code) {
    case 0:
      return {
        label: "Clear Sky",
        icon: Sun,
        bgClass: isDay 
          ? "from-amber-400 to-orange-500 text-white" 
          : "from-slate-900 to-indigo-950 text-indigo-100",
        textClass: isDay ? "text-amber-500" : "text-indigo-400",
      };
    case 1:
    case 2:
      return {
        label: code === 1 ? "Mainly Clear" : "Partly Cloudy",
        icon: CloudSun,
        bgClass: isDay 
          ? "from-blue-400 to-sky-500 text-white" 
          : "from-slate-800 to-slate-950 text-slate-200",
        textClass: isDay ? "text-sky-500" : "text-slate-400",
      };
    case 3:
      return {
        label: "Overcast",
        icon: Cloud,
        bgClass: "from-slate-400 to-slate-600 text-white",
        textClass: "text-slate-500",
      };
    case 45:
    case 48:
      return {
        label: "Foggy",
        icon: CloudFog,
        bgClass: "from-slate-300 to-zinc-500 text-white",
        textClass: "text-zinc-500",
      };
    case 51:
    case 53:
    case 55:
      return {
        label: "Drizzle",
        icon: CloudDrizzle,
        bgClass: "from-teal-400 to-cyan-600 text-white",
        textClass: "text-cyan-500",
      };
    case 56:
    case 57:
      return {
        label: "Freezing Drizzle",
        icon: CloudSnow,
        bgClass: "from-sky-300 to-blue-500 text-white",
        textClass: "text-sky-400",
      };
    case 61:
    case 63:
    case 65:
      return {
        label: code === 61 ? "Light Rain" : code === 63 ? "Moderate Rain" : "Heavy Rain",
        icon: CloudRain,
        bgClass: "from-blue-500 to-indigo-600 text-white",
        textClass: "text-blue-500",
      };
    case 66:
    case 67:
      return {
        label: "Freezing Rain",
        icon: CloudSnow,
        bgClass: "from-cyan-500 to-sky-600 text-white",
        textClass: "text-cyan-600",
      };
    case 71:
    case 73:
    case 75:
      return {
        label: code === 71 ? "Light Snow" : code === 73 ? "Moderate Snow" : "Heavy Snow",
        icon: Snowflake,
        bgClass: "from-sky-200 to-slate-400 text-slate-800",
        textClass: "text-sky-400",
      };
    case 77:
      return {
        label: "Snow Grains",
        icon: Snowflake,
        bgClass: "from-sky-200 to-slate-400 text-slate-800",
        textClass: "text-sky-400",
      };
    case 80:
    case 81:
    case 82:
      return {
        label: "Rain Showers",
        icon: CloudRain,
        bgClass: "from-blue-600 to-indigo-700 text-white",
        textClass: "text-blue-600",
      };
    case 85:
    case 86:
      return {
        label: "Snow Showers",
        icon: CloudSnow,
        bgClass: "from-cyan-300 to-blue-400 text-white",
        textClass: "text-cyan-400",
      };
    case 95:
      return {
        label: "Thunderstorm",
        icon: CloudLightning,
        bgClass: "from-purple-700 to-slate-900 text-white",
        textClass: "text-purple-600",
      };
    case 96:
    case 99:
      return {
        label: "Thunderstorm with Hail",
        icon: CloudLightning,
        bgClass: "from-fuchsia-800 to-slate-950 text-white",
        textClass: "text-fuchsia-600",
      };
    default:
      return {
        label: "Unknown Conditions",
        icon: HelpCircle,
        bgClass: "from-zinc-500 to-zinc-700 text-white",
        textClass: "text-zinc-500",
      };
  }
}
