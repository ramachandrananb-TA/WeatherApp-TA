import { WeatherData, WeatherRecommendations, RecommendationCategory, IntelligenceAlert } from "../types";
import { getWeatherCondition } from "./weatherUtils";

/**
 * Programmatic Weather Recommendation Engine
 * Analyzes multi-dimensional meteorological logs to generate high-fidelity,
 * deterministic planning insights, apparel advice, safety warnings, and trend analyses.
 */
export function generateRecommendations(weather: WeatherData, cityName: string): WeatherRecommendations {
  const current = weather.current;
  const daily = weather.daily;
  const temp = current.temperature_2m;
  const cond = getWeatherCondition(current.weather_code, current.is_day === 1);
  
  // 1. Alert Generation
  let alert: IntelligenceAlert = {
    severity: "none",
    message: "No immediate climate or atmospheric hazards detected. Enjoy your day!"
  };

  const windSpeed = current.wind_speed_10m;
  const rainToday = daily.precipitation_sum?.[0] || 0;
  const uvMax = daily.uv_index_max?.[0] || 0;
  const tempMax = daily.temperature_2m_max?.[0] || 0;
  const tempMin = daily.temperature_2m_min?.[0] || 0;

  if (windSpeed > 40) {
    alert = {
      severity: "danger",
      message: `Severe wind advisories active with speeds reaching ${windSpeed} km/h. Secure external property and exercise high caution outdoors.`
    };
  } else if (tempMax > 35) {
    alert = {
      severity: "danger",
      message: `Extreme heat advisory: Peaks of ${tempMax}°C expected today. Minimize outdoor activities during peak hours and maintain absolute hydration.`
    };
  } else if (tempMin < 0) {
    alert = {
      severity: "warning",
      message: `Sub-zero temperatures detected (${tempMin}°C). Freeze risk in effect. Watch for slick roadways and protect sensitive external pipes.`
    };
  } else if (uvMax >= 8) {
    alert = {
      severity: "warning",
      message: `Very High UV levels (Index ${uvMax.toFixed(1)}). Protective sunscreen (SPF 30+), hats, and eye cover are strongly recommended.`
    };
  } else if (current.precipitation > 4 || rainToday > 15) {
    alert = {
      severity: "warning",
      message: `Significant localized rainfall detected (${rainToday.toFixed(1)} mm). Expect damp surfaces and localized puddles. Keep rain gear accessible.`
    };
  } else if (current.precipitation > 0) {
    alert = {
      severity: "info",
      message: `Light precipitation (${current.precipitation.toFixed(1)} mm) currently observed. Commute routes are wet; a light umbrella is advised.`
    };
  }

  // 2. Summary Generation
  const forecastTrend = daily.temperature_2m_max[1] > tempMax 
    ? "warming up" 
    : daily.temperature_2m_max[1] < tempMax - 1.5 
      ? "cooling down" 
      : "remaining stable";

  const summary = `Today in ${cityName}, expect ${cond.label.toLowerCase()} with a current temperature of ${temp.toFixed(1)}°C. Over the coming week, temperatures will range from a low of ${Math.min(...daily.temperature_2m_min).toFixed(0)}°C up to a maximum of ${Math.max(...daily.temperature_2m_max).toFixed(0)}°C, with conditions ${forecastTrend}.`;

  // 3. Category Recommendations
  const categories: RecommendationCategory[] = [];

  // Category A: Clothing & Gear
  let clothingRec = "";
  let clothingIcon = "Shirt";
  if (temp < 10) {
    clothingRec = "Cold weather regime. Heavy coats, layered thermal innerwear, gloves, and thick socks are necessary to retain core warmth.";
  } else if (temp >= 10 && temp < 20) {
    clothingRec = "Cool to mild climate. Layering with a durable fleece, lightweight jacket, or knit sweater is ideal for adaptive comfort.";
  } else {
    clothingRec = "Warm meteorological conditions. Opt for light, highly breathable fabrics, comfortable shorts or trousers, and protective shades.";
  }
  if (current.precipitation > 0) {
    clothingRec += " Add waterproof outerwear or carry a wind-resistant umbrella.";
    clothingIcon = "CloudRain";
  }
  categories.push({
    title: "Apparel & Gear Suitability",
    recommendation: clothingRec,
    icon: clothingIcon
  });

  // Category B: Outdoor Suitability
  let outdoorRec = "";
  if (current.precipitation > 2 || current.weather_code >= 60) {
    outdoorRec = "Suboptimal outdoor suitability. Wet grounds and ongoing precipitation make indoor recreational spaces or home fitness far more favorable.";
  } else if (tempMax > 34) {
    outdoorRec = "High-thermal stress warning. Limit heavy training outdoors. If necessary, plan activities for early morning or post-sunset hours.";
  } else if (temp < 5) {
    outdoorRec = "Chilly conditions. Light outdoor jogs are feasible, but ensure you keep extremities covered. Limit idle exposure.";
  } else {
    outdoorRec = "Excellent outdoor suitability. Low wind resistance, pleasant temperatures, and clear views offer perfect conditions for hiking, cycling, or running.";
  }
  categories.push({
    title: "Outdoor & Athletic Suitability",
    recommendation: outdoorRec,
    icon: "Bike"
  });

  // Category C: Commute & Road Conditions
  let commuteRec = "";
  if (current.precipitation > 3 || current.weather_code >= 61) {
    commuteRec = "Damp highways. Wet asphalt significantly reduces braking traction. Increase follow distances, activate headlights, and expect slight delays.";
  } else if (windSpeed > 35) {
    commuteRec = "High wind turbulence. Tall commercial vehicles should exercise extreme care. Maintain a steady grip on the wheel to counteract sudden crosswinds.";
  } else if (current.weather_code >= 45 && current.weather_code <= 48) {
    commuteRec = "Thick fog is impacting local sightlines. Lower your transit speed and use fog-lights or low beams strictly.";
  } else {
    commuteRec = "Highly favorable road parameters. Normal dry surfaces, excellent visibility, and calm winds suggest stable, uninterrupted commuting times.";
  }
  categories.push({
    title: "Commute & Transit Hazards",
    recommendation: commuteRec,
    icon: "Car"
  });

  // Category D: Home, Safety & Gardening
  let homeRec = "";
  if (tempMin <= 3) {
    homeRec = "Overnight frost warning. Cover outdoor sensitive vegetation or migrate potted plants indoors. Insulate exposed pipe clusters.";
  } else if (tempMax > 32) {
    homeRec = "Elevated soil evaporation. Adjust irrigation cycles for gardens, scheduling hydration early in the day. Keep household cooling efficient.";
  } else if (windSpeed > 30) {
    homeRec = "Gusty parameters. Bring in loose patio cushions, trash bins, and fragile potted decorations to avoid environmental damage.";
  } else {
    homeRec = "Favorable domestic window. Perfect ambient conditions for home ventilation, routine lawn watering, and exterior structural maintenance.";
  }
  categories.push({
    title: "Home, Garden & Asset Safety",
    recommendation: homeRec,
    icon: "Home"
  });

  // 4. Climate Trend Box Analysis
  let climateTrend = "";
  const avgMaxTemp = daily.temperature_2m_max.reduce((sum, val) => sum + val, 0) / daily.temperature_2m_max.length;
  const avgPressure = weather.current.pressure_msl;

  if (avgPressure > 1018) {
    climateTrend = `High barometric pressure readings (${avgPressure.toFixed(0)} hPa) signal high atmospheric stability over ${cityName}. This promises dry micro-climatic trends with high thermal consistency over the next several cycles.`;
  } else if (avgPressure < 1009) {
    climateTrend = `Low atmospheric pressure zones (${avgPressure.toFixed(0)} hPa) represent unstable meteorological currents. Expect volatile cloud formation, sudden wind shifts, and periodic precipitation events.`;
  } else {
    climateTrend = `Stable transitional thermal profiles observed. With an average 7-day high of ${avgMaxTemp.toFixed(1)}°C and balanced pressure charts, the regional climate is pacing predictably with normal seasonal expectations.`;
  }

  return {
    summary,
    alert,
    categories,
    climateTrend
  };
}
