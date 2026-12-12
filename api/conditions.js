export default async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  const latitude = Number(req.query.latitude);
  const longitude = Number(req.query.longitude);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude) ||
      Math.abs(latitude) > 90 || Math.abs(longitude) > 180) {
    return res.status(400).json({ error: "Valid latitude and longitude are required." });
  }

  const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
  weatherUrl.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,cloud_cover,shortwave_radiation",
    hourly: "uv_index",
    daily: "temperature_2m_max,temperature_2m_min",
    past_days: "3",
    forecast_days: "1",
    timezone: "auto"
  }).toString();

  const airUrl = new URL("https://air-quality-api.open-meteo.com/v1/air-quality");
  airUrl.search = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: "pm2_5,ozone,uv_index",
    hourly: "uv_index",
    timezone: "auto"
  }).toString();

  try {
    const [weatherResponse, airResponse] = await Promise.all([
      fetch(weatherUrl), fetch(airUrl)
    ]);
    if (!weatherResponse.ok) throw new Error("Weather provider unavailable");
    const weather = await weatherResponse.json();
    const air = airResponse.ok ? await airResponse.json() : null;

    // Open-Meteo's current block may not include UV in every response; use
    // the latest hourly value as a fallback when available.
    if (air && air.current && air.current.uv_index == null && air.hourly?.uv_index) {
      const idx = air.hourly.time?.indexOf(air.current.time);
      if (idx >= 0) air.current.uv_index = air.hourly.uv_index[idx];
    }
    return res.status(200).json({ weather, air, fetchedAt: new Date().toISOString() });
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: "Could not retrieve environmental data." });
  }
}
