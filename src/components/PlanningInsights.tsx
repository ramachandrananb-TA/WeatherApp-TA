import { 
  Shirt, 
  Bike, 
  Car, 
  Home, 
  Shield, 
  AlertTriangle, 
  CloudRain, 
  Sun, 
  Wind,
  Info,
  AlertOctagon,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { WeatherRecommendations } from "../types";

interface PlanningInsightsProps {
  recommendations: WeatherRecommendations | null;
  isLoading: boolean;
  error: string | null;
}

// Icon mapping dictionary
const iconMap: Record<string, any> = {
  Shirt: Shirt,
  Bike: Bike,
  Car: Car,
  Home: Home,
  Shield: Shield,
  AlertTriangle: AlertTriangle,
  CloudRain: CloudRain,
  Sun: Sun,
  Wind: Wind,
};

export default function PlanningInsights({ recommendations, isLoading, error }: PlanningInsightsProps) {
  if (isLoading) {
    return (
      <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[28px] p-6 shadow-xl space-y-6 animate-pulse">
        <div className="flex items-center space-x-3">
          <div className="h-6 w-6 bg-white/10 rounded-full" />
          <div className="h-5 w-48 bg-white/10 rounded-lg" />
        </div>
        
        {/* Skeleton Alert */}
        <div className="h-16 bg-white/5 rounded-2xl border border-white/5" />

        {/* Skeleton Summary */}
        <div className="space-y-2">
          <div className="h-4 bg-white/10 rounded-lg w-full" />
          <div className="h-4 bg-white/10 rounded-lg w-5/6" />
        </div>

        {/* Skeleton Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-28 bg-white/5 rounded-2xl border border-white/5" />
          <div className="h-28 bg-white/5 rounded-2xl border border-white/5" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-rose-950/20 border border-rose-500/20 rounded-[28px] p-6 text-center text-rose-200 backdrop-blur-md">
        <AlertTriangle className="h-10 w-10 mx-auto text-rose-400 mb-2" />
        <h4 className="font-bold text-base mb-1">Could Not Generate Recommendations</h4>
        <p className="text-xs text-rose-300 max-w-md mx-auto">
          {error}. The local rule engine continues to monitor weather metrics.
        </p>
      </div>
    );
  }

  if (!recommendations) {
    return (
      <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[28px] p-6 text-center text-white/50">
        <Sparkles className="h-8 w-8 mx-auto text-white/20 mb-2 animate-pulse" />
        <p className="text-sm font-medium">Select or search for a city to see planning insights.</p>
      </div>
    );
  }

  const { summary, alert, categories, climateTrend } = recommendations;

  // Set alert color configuration
  const alertStyles = {
    none: {
      bg: "bg-white/5",
      border: "border-white/10",
      text: "text-white/80",
      iconColor: "text-blue-400",
      icon: Info,
    },
    info: {
      bg: "bg-blue-500/10",
      border: "border-blue-400/20",
      text: "text-blue-200",
      iconColor: "text-blue-400",
      icon: Info,
    },
    warning: {
      bg: "bg-amber-500/10",
      border: "border-amber-400/20",
      text: "text-amber-200",
      iconColor: "text-amber-400",
      icon: AlertTriangle,
    },
    danger: {
      bg: "bg-rose-500/10",
      border: "border-rose-400/20",
      text: "text-rose-200",
      iconColor: "text-rose-400",
      icon: AlertOctagon,
    },
  }[alert.severity || "none"];

  const AlertIcon = alertStyles.icon;

  return (
    <div className="bg-indigo-950/10 border border-indigo-400/20 backdrop-blur-xl rounded-[28px] p-6 shadow-xl space-y-6 text-white">
      {/* Title */}
      <div className="flex items-center space-x-2.5">
        <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-ping"></div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-300">
          Aura Climate Planning Hub
        </h3>
      </div>

      {/* Alert Banner if present */}
      {alert.message && alert.severity !== "none" && (
        <div className={`p-4 rounded-2xl border backdrop-blur-md ${alertStyles.bg} ${alertStyles.border} flex items-start space-x-3`}>
          <AlertIcon className={`h-5 w-5 ${alertStyles.iconColor} mt-0.5 flex-shrink-0`} />
          <div className="flex-1 min-w-0">
            <span className={`text-[9px] font-extrabold uppercase tracking-widest block ${alertStyles.iconColor}`}>
              Climate Hazard Indicator
            </span>
            <p className={`text-xs font-semibold mt-1 ${alertStyles.text}`}>{alert.message}</p>
          </div>
        </div>
      )}

      {/* High-Level Summary Card */}
      <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
        <span className="text-[10px] font-extrabold text-indigo-300 uppercase tracking-widest block mb-2">
          Daily Assessed Forecast Summary
        </span>
        <p className="text-indigo-100 text-sm leading-relaxed font-medium">
          {summary}
        </p>
      </div>

      {/* Recommendation Categories */}
      <div className="space-y-3.5">
        <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block">
          Insight Metrics & Suggestive Actions
        </span>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categories.map((cat, index) => {
            const CatIcon = iconMap[cat.icon] || Info;
            return (
              <div 
                key={`${cat.title}-${index}`}
                className="p-4 rounded-2xl border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all flex items-start space-x-3.5 group"
              >
                <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 flex-shrink-0 group-hover:scale-105 transition-transform">
                  <CatIcon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">
                    {cat.title}
                  </h4>
                  <p className="text-white/60 text-xs mt-1.5 leading-relaxed font-medium">
                    {cat.recommendation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Climate Trend Box */}
      {climateTrend && (
        <div className="pt-5 border-t border-white/5 flex items-start space-x-3">
          <TrendingUp className="h-4.5 w-4.5 text-indigo-400 flex-shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest block">
              Regional Climate Outlook Trend
            </span>
            <p className="text-xs text-white/40 mt-1 leading-relaxed font-mono italic">
              "{climateTrend}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
