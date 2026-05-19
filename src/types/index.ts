// ── Location ──────────────────────────────────────────────────────────────────
export interface Location {
  lat: number
  lon: number
  name: string
}

// ── Astronomy API ─────────────────────────────────────────────────────────────
export interface AstronomyAPIBody {
  id: string
  name: string
  distance: { fromEarth: { au: string; km: string } }
  position: {
    horizontal: { altitude: { degrees: string }; azimuth: { degrees: string } }
    equatorial: { rightAscension: { hours: string }; declination: { degrees: string } }
  }
  events: { rise: string | null; set: string | null; transit: string | null }
  extraInfo: { elongation?: string; magnitude?: string; phase?: { string: string; fraction: number } }
}

export interface AstronomyAPIResponse {
  data: {
    observer: {
      location: { longitude: number; latitude: number; elevation: number }
      date: string
      time: string
    }
    table: {
      header: string[]
      rows: Array<{
        cells: Array<{ id: string; name: string; position: AstronomyAPIBody['position'] }>
      }>
    }
  }
}

export interface StarMapResponse {
  data: { imageUrl: string }
}

// ── App State ─────────────────────────────────────────────────────────────────
export interface StarData {
  imageUrl?: string
  bodies?: AstronomyAPIBody[]
  error?: string
}

export interface FormState {
  date: string
  location: Location | null
}

// ── Generated stars (for client SVG) ─────────────────────────────────────────
export interface StarPoint {
  x: number
  y: number
  r: number
  op: number
  twinkle: boolean
  hue: string
  delay: number
}

export interface ConstellationLine {
  nodes: Array<{ x: number; y: number }>
}
