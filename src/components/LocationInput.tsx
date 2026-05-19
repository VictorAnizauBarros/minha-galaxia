"use client";

import type { Location } from "@/types";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";

// ── Known cities fallback (when no API key configured) ────────────────────────
const CITY_DB: Record<string, Location> = {
  "são paulo": { lat: -23.5505, lon: -46.6333, name: "São Paulo, Brasil" },
  "sao paulo": { lat: -23.5505, lon: -46.6333, name: "São Paulo, Brasil" },
  "rio de janeiro": {
    lat: -22.9068,
    lon: -43.1729,
    name: "Rio de Janeiro, Brasil",
  },
  rio: { lat: -22.9068, lon: -43.1729, name: "Rio de Janeiro, Brasil" },
  brasília: { lat: -15.8267, lon: -47.9218, name: "Brasília, Brasil" },
  brasilia: { lat: -15.8267, lon: -47.9218, name: "Brasília, Brasil" },
  salvador: { lat: -12.9714, lon: -38.5014, name: "Salvador, Brasil" },
  fortaleza: { lat: -3.7172, lon: -38.5433, name: "Fortaleza, Brasil" },
  "belo horizonte": {
    lat: -19.9167,
    lon: -43.9345,
    name: "Belo Horizonte, Brasil",
  },
  manaus: { lat: -3.119, lon: -60.0217, name: "Manaus, Brasil" },
  curitiba: { lat: -25.4278, lon: -49.2731, name: "Curitiba, Brasil" },
  recife: { lat: -8.0476, lon: -34.877, name: "Recife, Brasil" },
  "porto alegre": {
    lat: -30.0346,
    lon: -51.2177,
    name: "Porto Alegre, Brasil",
  },
  belém: { lat: -1.4554, lon: -48.4898, name: "Belém, Brasil" },
  belem: { lat: -1.4554, lon: -48.4898, name: "Belém, Brasil" },
  florianópolis: { lat: -27.5954, lon: -48.548, name: "Florianópolis, Brasil" },
  florianopolis: { lat: -27.5954, lon: -48.548, name: "Florianópolis, Brasil" },
  "new york": { lat: 40.7128, lon: -74.006, name: "Nova York, EUA" },
  "nova york": { lat: 40.7128, lon: -74.006, name: "Nova York, EUA" },
  london: { lat: 51.5074, lon: -0.1278, name: "Londres, Reino Unido" },
  londres: { lat: 51.5074, lon: -0.1278, name: "Londres, Reino Unido" },
  paris: { lat: 48.8566, lon: 2.3522, name: "Paris, França" },
  tokyo: { lat: 35.6762, lon: 139.6503, name: "Tóquio, Japão" },
  tóquio: { lat: 35.6762, lon: 139.6503, name: "Tóquio, Japão" },
  lisbon: { lat: 38.7223, lon: -9.1393, name: "Lisboa, Portugal" },
  lisboa: { lat: 38.7223, lon: -9.1393, name: "Lisboa, Portugal" },
  rome: { lat: 41.9028, lon: 12.4964, name: "Roma, Itália" },
  roma: { lat: 41.9028, lon: 12.4964, name: "Roma, Itália" },
  berlin: { lat: 52.52, lon: 13.405, name: "Berlim, Alemanha" },
  berlim: { lat: 52.52, lon: 13.405, name: "Berlim, Alemanha" },
  madrid: { lat: 40.4168, lon: -3.7038, name: "Madrid, Espanha" },
  "buenos aires": {
    lat: -34.6037,
    lon: -58.3816,
    name: "Buenos Aires, Argentina",
  },
  sydney: { lat: -33.8688, lon: 151.2093, name: "Sydney, Austrália" },
};

async function geocodeCity(query: string): Promise<Location> {
  // Try built-in DB first (no API needed)
  const key = query.trim().toLowerCase();
  if (CITY_DB[key]) return CITY_DB[key];

  // Try Open-Meteo Geocoding API (free, no key required)
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=pt&format=json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Geocoding failed");
  const data = await res.json();
  if (!data.results?.length) throw new Error("City not found");
  const r = data.results[0];
  return { lat: r.latitude, lon: r.longitude, name: `${r.name}, ${r.country}` };
}

// ── Component ─────────────────────────────────────────────────────────────────
interface LocationInputProps {
  onLocationSet: (loc: Location) => void;
}

export function LocationInput({ onLocationSet }: LocationInputProps) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [detected, setDetected] = useState<Location | null>(null);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) {
      setError("Digite uma cidade.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const loc = await geocodeCity(query);
      setDetected(loc);
      onLocationSet(loc);
    } catch {
      setError(
        'Cidade não encontrada. Tente: "São Paulo", "Paris", "New York".',
      );
    } finally {
      setLoading(false);
    }
  }, [query, onLocationSet]);

  const handleGPS = useCallback(() => {
    if (!navigator.geolocation) {
      setError("GPS não disponível neste dispositivo.");
      return;
    }
    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: Location = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
          name: "Minha localização atual",
        };
        setDetected(loc);
        onLocationSet(loc);
        setLoading(false);
      },
      () => {
        setError("Permissão de localização negada.");
        setLoading(false);
      },
    );
  }, [onLocationSet]);

  return (
    <div className="flex flex-col gap-2.5">
      <label className="text-[11px] text-violet-300/70 tracking-[0.12em] uppercase font-sans">
        Localização
      </label>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder="Ex: São Paulo, Paris, Tokyo…"
          className="violet-input min-w-0 flex-1 rounded-xl px-4 py-3 text-sm font-sans"
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:w-auto w-full">
          <button
            onClick={handleSearch}
            disabled={loading}
            className="btn-galaxy w-full sm:w-auto rounded-xl px-4 py-3 text-white font-sans text-base disabled:opacity-60 disabled:cursor-not-allowed"
            aria-label="Buscar localização"
          >
            {loading ? (
              <span className="inline-block animate-spin-slow">✦</span>
            ) : (
              "🔍"
            )}
          </button>
          <button
            onClick={handleGPS}
            disabled={loading}
            className="w-full sm:w-auto rounded-xl px-3.5 py-3 text-violet-300/80 text-base border border-violet-500/30 bg-violet-500/10 hover:bg-violet-500/20 transition-colors disabled:opacity-50"
            aria-label="Usar minha localização GPS"
            title="Usar localização atual"
          >
            📍
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-red-400/90 text-xs font-sans"
          >
            {error}
          </motion.p>
        )}
        {detected && !error && (
          <motion.p
            key="success"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-emerald-400/85 text-xs font-sans"
          >
            ✓ {detected.name} &nbsp;({detected.lat.toFixed(3)}°,{" "}
            {detected.lon.toFixed(3)}°)
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
