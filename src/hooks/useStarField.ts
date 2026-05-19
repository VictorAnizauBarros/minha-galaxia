"use client";

import type { ConstellationLine, StarPoint } from "@/types";
import { useMemo } from "react";

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

interface StarField {
  stars: StarPoint[];
  constellations: ConstellationLine[];
  moonPhase: number;
}

export function useStarField(
  date: string | null,
  lat: number | null,
  lon: number | null,
  width: number = 320,
  height: number = 320,
  count: number = 340,
): StarField {
  return useMemo(() => {
    const seedStr = `${date ?? "none"}${lat ?? 0}${lon ?? 0}`;
    const seed = Array.from(seedStr).reduce(
      (a, c) => (a * 31 + c.charCodeAt(0)) | 0,
      1,
    );
    const rand = seededRandom(seed);

    // Stars
    const stars: StarPoint[] = Array.from({ length: count }, () => {
      const hueRoll = rand();
      let hue = "255,255,255";
      if (hueRoll > 0.88)
        hue = "200,210,255"; // blue giant
      else if (hueRoll > 0.82) hue = "255,220,170"; // orange giant

      return {
        x: rand() * width,
        y: rand() * height,
        r: rand() * 1.7 + 0.2,
        op: rand() * 0.65 + 0.3,
        twinkle: rand() > 0.72,
        hue,
        delay: rand() * 3.5,
      };
    });

    // Constellations: 5 groups of connected nodes
    const constellations: ConstellationLine[] = Array.from(
      { length: 5 },
      () => {
        const cx = rand() * width * 0.7 + width * 0.12;
        const cy = rand() * height * 0.7 + height * 0.12;
        const nodeCount = Math.floor(rand() * 3) + 4;
        return {
          nodes: Array.from({ length: nodeCount }, () => ({
            x: cx + (rand() - 0.5) * 90,
            y: cy + (rand() - 0.5) * 90,
          })),
        };
      },
    );

    // Moon phase (approximate)
    const moonPhase = date
      ? ((new Date(date + "T00:00:00").getTime() / 86_400_000 - 2_451_550.1) /
          29.53058) %
        1
      : 0.5;

    return { stars, constellations, moonPhase: Math.abs(moonPhase) };
  }, [date, lat, lon, width, height, count]);
}
