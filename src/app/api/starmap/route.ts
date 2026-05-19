import { NextRequest, NextResponse } from 'next/server'

/**
 * POST /api/starmap
 * Body: { date: string; lat: number; lon: number }
 *
 * Proxies to AstronomyAPI.com (requires credentials in .env.local):
 *   ASTRONOMY_API_APP_ID=your_app_id
 *   ASTRONOMY_API_SECRET=your_secret
 *
 * If no credentials are configured, returns a mock response so the
 * frontend SVG generator is used instead.
 */
export async function POST(req: NextRequest) {
  const body = await req.json()
  const { date, lat, lon } = body as { date: string; lat: number; lon: number }

  if (!date || lat === undefined || lon === undefined) {
    return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
  }

  const appId  = process.env.ASTRONOMY_API_APP_ID
  const secret = process.env.ASTRONOMY_API_SECRET

  // ── If no credentials, return mock so the client SVG kicks in ──
  if (!appId || !secret) {
    return NextResponse.json({
      source: 'client-svg',
      message: 'No AstronomyAPI credentials configured. Using client-side star generation.',
    })
  }

  try {
    const credentials = Buffer.from(`${appId}:${secret}`).toString('base64')

    // Request star-map image from AstronomyAPI
    const payload = {
      style: 'default',
      observer: { latitude: lat, longitude: lon, date },
      view: { type: 'area', parameters: { position: { equatorial: { rightAscension: 0, declination: 0 } }, zoom: 3 } },
    }

    const res = await fetch('https://api.astronomyapi.com/api/v2/studio/star-chart', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${credentials}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      const text = await res.text()
      console.error('AstronomyAPI error:', res.status, text)
      return NextResponse.json({ source: 'client-svg', error: 'AstronomyAPI error, using fallback.' })
    }

    const data = await res.json()
    return NextResponse.json({ source: 'astronomy-api', imageUrl: data.data.imageUrl })
  } catch (err) {
    console.error('Star map error:', err)
    return NextResponse.json({ source: 'client-svg', error: 'Request failed, using fallback.' })
  }
}
