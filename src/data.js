export function normalizeEonetEvent(event) {
  const geometry = Array.isArray(event?.geometry) ? event.geometry : [];
  const point = [...geometry].reverse().find(item =>
    Array.isArray(item?.coordinates) &&
    item.coordinates.length >= 2 &&
    Number.isFinite(item.coordinates[0]) &&
    Number.isFinite(item.coordinates[1]) &&
    Math.abs(item.coordinates[0]) <= 180 &&
    Math.abs(item.coordinates[1]) <= 90
  );
  if (!point) return null;
  const [longitude, latitude] = point.coordinates;
  return {
    id: String(event.id ?? event.title ?? `${latitude},${longitude}`),
    title: String(event.title ?? 'Untitled event'),
    category: event.categories?.[0]?.title ?? 'Environmental event',
    date: point.date ?? null,
    geometryType: point.type ?? 'Unspecified',
    latitude, longitude,
    description: event.description || 'The source catalog does not provide a further description.',
    source: event.sources?.[0]?.url ?? event.link ?? 'https://eonet.gsfc.nasa.gov/',
    sourceTitle: event.sources?.[0]?.id ?? 'NASA EONET'
  };
}

export async function fetchWildfireEvents(fetchImpl = fetch) {
  const response = await fetchImpl('https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=wildfires&limit=100');
  if (!response.ok) throw new Error(`NASA EONET returned HTTP ${response.status}`);
  const payload = await response.json();
  if (!Array.isArray(payload.events)) throw new Error('Unexpected NASA EONET response shape');
  return payload.events.map(normalizeEonetEvent).filter(Boolean);
}

export async function fetchWeather(latitude, longitude, fetchImpl = fetch) {
  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    timezone: 'auto'
  }).toString();
  const response = await fetchImpl(url);
  if (!response.ok) throw new Error(`Open-Meteo returned HTTP ${response.status}`);
  const payload = await response.json();
  if (!payload.current || !Number.isFinite(payload.current.temperature_2m)) {
    throw new Error('Weather response is missing current temperature');
  }
  return {
    current: payload.current,
    units: payload.current_units ?? {},
    timezone: payload.timezone ?? 'Provider timezone not supplied',
    time: payload.current.time ?? null
  };
}
