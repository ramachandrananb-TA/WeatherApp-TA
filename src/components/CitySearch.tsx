import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin, Loader2, Clock, X } from "lucide-react";
import { GeocodingResult } from "../types";

interface CitySearchProps {
  onSelectCity: (city: GeocodingResult) => void;
  isLoading: boolean;
}

export default function CitySearch({ onSelectCity, isLoading }: CitySearchProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [recentSearches, setRecentSearches] = useState<GeocodingResult[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load recent searches on mount
  useEffect(() => {
    const saved = localStorage.getItem("weather_recent_searches");
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse recent searches", e);
      }
    }
  }, []);

  // Save recent search
  const saveToRecent = (city: GeocodingResult) => {
    const updated = [
      city,
      ...recentSearches.filter((item) => item.id !== city.id),
    ].slice(0, 5); // Keep last 5
    setRecentSearches(updated);
    localStorage.setItem("weather_recent_searches", JSON.stringify(updated));
  };

  // Clear a specific recent search
  const removeRecentSearch = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = recentSearches.filter((item) => item.id !== id);
    setRecentSearches(updated);
    localStorage.setItem("weather_recent_searches", JSON.stringify(updated));
  };

  // Fetch suggestions
  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    const delayDebounce = setTimeout(async () => {
      setIsSearching(true);
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            query
          )}&count=5&language=en&format=json`
        );
        const data = await response.json();
        if (data.results) {
          setSuggestions(data.results);
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error("Geocoding fetch failed", error);
        setSuggestions([]);
      } finally {
        setIsSearching(false);
      }
    }, 400); // 400ms debounce

    return () => clearTimeout(delayDebounce);
  }, [query]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (city: GeocodingResult) => {
    onSelectCity(city);
    saveToRecent(city);
    setQuery("");
    setShowDropdown(false);
  };

  return (
    <div className="relative w-full max-w-xl mx-auto" ref={dropdownRef}>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-400">
          {isLoading || isSearching ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </div>
        <input
          id="city-search-input"
          type="text"
          className="block w-full pl-12 pr-5 py-3.5 border border-white/10 backdrop-blur-xl rounded-full bg-white/5 text-white placeholder-white/40 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all shadow-xl text-sm"
          placeholder="Search for a city (e.g., Tokyo, London, Paris)..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          aria-label="Search city"
        />
      </div>

      {showDropdown && (
        <div className="absolute z-50 w-full mt-3 bg-slate-950/90 border border-white/10 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Autocomplete Suggestions */}
          {suggestions.length > 0 && (
            <div className="py-2.5">
              <div className="px-5 py-1.5 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                Locations found
              </div>
              {suggestions.map((city) => (
                <button
                  key={city.id}
                  onClick={() => handleSelect(city)}
                  className="w-full px-5 py-3.5 text-left hover:bg-white/5 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center space-x-3.5">
                    <MapPin className="h-4.5 w-4.5 text-blue-400 group-hover:scale-110 transition-transform" />
                    <div>
                      <span className="font-bold text-white group-hover:text-blue-300 transition-colors">
                        {city.name}
                      </span>
                      <span className="ml-2 text-xs text-white/50">
                        {city.admin1 ? `${city.admin1}, ` : ""}
                        {city.country}
                      </span>
                    </div>
                  </div>
                  {city.country_code && (
                    <span className="text-[10px] px-2 py-0.5 bg-white/10 text-white/80 rounded uppercase font-bold tracking-widest">
                      {city.country_code}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {/* No results message */}
          {query.trim().length >= 2 && suggestions.length === 0 && !isSearching && (
            <div className="px-5 py-8 text-center text-white/50 text-xs font-semibold">
              No matching locations found for "{query}"
            </div>
          )}

          {/* Recent Searches */}
          {recentSearches.length > 0 && query.trim().length < 2 && (
            <div className="py-2.5 border-t border-white/5 first:border-t-0">
              <div className="px-5 py-1.5 text-[10px] font-bold text-white/40 uppercase tracking-widest flex items-center justify-between">
                <span>Recent Searches</span>
                <Clock className="h-3.5 w-3.5 text-white/30" />
              </div>
              {recentSearches.map((city) => (
                <div
                  key={`recent-${city.id}`}
                  className="w-full hover:bg-white/5 flex items-center justify-between transition-colors group cursor-pointer"
                  onClick={() => onSelectCity(city)}
                >
                  <div className="px-5 py-3.5 flex items-center space-x-3.5 flex-1">
                    <MapPin className="h-4.5 w-4.5 text-white/40 group-hover:text-blue-400 transition-colors" />
                    <div className="text-left">
                      <span className="font-bold text-white group-hover:text-blue-300 transition-colors">
                        {city.name}
                      </span>
                      <span className="ml-2 text-xs text-white/40">
                        {city.admin1 ? `${city.admin1}, ` : ""}
                        {city.country}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => removeRecentSearch(city.id, e)}
                    className="p-1.5 mr-4 text-white/40 hover:text-rose-400 hover:bg-white/5 rounded-full transition-colors"
                    title="Remove from history"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Quick tip when search is empty */}
          {query.trim().length < 2 && recentSearches.length === 0 && (
            <div className="px-5 py-8 text-center text-white/40 text-xs font-medium">
              Type at least 2 characters to search for any city globally.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
