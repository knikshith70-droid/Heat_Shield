# HEATSHIELD

A responsive single-page prototype that combines thermal stress, solar exposure, air-quality indicators, recent hot-day context, personal exposure and response tools.

## Deploy to Vercel

1. Extract this ZIP.
2. Create a GitHub repository and upload the contents of this folder (the `api` folder must be at the project root).
3. Import the repository into Vercel.
4. Keep the default project settings and deploy.
5. Open the deployed URL. The frontend calls `/api/conditions`, a Vercel Function that fetches Open-Meteo weather and air-quality data.

No Firebase project or API key is required for this prototype.

## Project structure

- `index.html` — responsive dashboard and client-side prototype logic.
- `api/conditions.js` — Vercel serverless function that retrieves weather and air-quality data.
- `vercel.json` — Vercel routing configuration.

## Important prototype limitations

- The risk index is an illustrative screening heuristic, **not medically validated**, not an official heat-health warning and not a substitute for local public-health alerts.
- Air-quality sub-scores are approximate indicators, not an official AQI calculation.
- Recent hot-day and warm-night indicators use simple thresholds for demonstration, not an official heatwave definition.
- UV-A and UV-B are not separately measured by this data source; UV index is a combined indicator of erythemally weighted UV exposure.
- Hydration records, delivery logs and arm slider positions are stored only in the current browser using localStorage. They are not shared between devices or users.
- Water-bot and arm controls are deliberately demo-only. They do not send commands to a physical robot.
- The SOS panel gives guidance and a phone link; it does not call emergency services or transmit a location automatically.
- The location name field currently supports Hyderabad by default. The Locate button can use browser geolocation after permission is granted.

## Before a real-world pilot

Use an authoritative, locally approved heat-health methodology and have the thresholds reviewed by qualified public-health professionals. Add a persistent database, user authentication, role-based access, audit logging and a separately secured robot command service before sharing worker data or connecting physical hardware. Do not let a browser button or an AI-generated classification directly actuate a robot.
