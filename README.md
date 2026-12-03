# TerraSignal

**See the signal. Understand the impact.**

TerraSignal is an original student hackathon prototype that turns public Earth-observation event records into an evidence-linked environmental briefing. Its first vertical is open wildfire events: users can explore NASA EONET catalog locations, inspect the source record, and request current weather context for the selected coordinate.

> TerraSignal is an awareness and exploration prototype, not an emergency-response system, fire-spread model, official satellite product, or substitute for local authorities.

## Why it exists

Environmental data is often fragmented across specialist catalogs, maps and weather services. A person looking at an event needs to know what was observed, where the record came from, what local context is available, and what the data does **not** establish. TerraSignal keeps those layers separate and visible.

## What works in this prototype

- Fetches open wildfire event records from the NASA EONET API v3.
- Validates and normalizes event geometry before displaying it.
- Displays event locations on an interactive OpenStreetMap-based map and in an accessible event list.
- Links each event back to its source record.
- Fetches current weather context from Open-Meteo when an event is selected.
- Clearly separates catalog observations from weather context and explanatory limitations.
- Does not invent sample events when a live source is unavailable.

## Run locally

Requirements: Node.js 18+ (tests) and Python 3 (static development server). A network connection is required for the live APIs, map tiles, and CDN assets.

Run `npm test` and then `npm run serve`. Open http://localhost:8000.

Alternatively, serve the folder with any static HTTP server. Do not open index.html directly as a file URL because browser ES module restrictions may block imports.

## Architecture

The browser runs the interface and Leaflet map. The data module retrieves open wildfire events from NASA EONET API v3 and current weather from the Open-Meteo Forecast API. OpenStreetMap supplies map tiles. The application is intentionally static: no backend, account, API key, or user data collection is required for the current prototype.

## Data interpretation and limitations

1. EONET is an event catalog. Its geometry is not guaranteed to be a precise fire perimeter or a real-time thermal detection point.
2. The interface uses the latest valid geometry coordinate in an event record as a map marker. This is a catalog location, not a claim about the full event footprint.
3. Weather values are current conditions returned for the selected coordinate. They are not forecasts of fire behaviour, ignition probability, or evacuation risk.
4. No machine-learning model or generative-AI inference is currently used in the running prototype. The explanation is deterministic and source-linked.
5. The prototype is not suitable for emergency decisions. Always consult official emergency services and local authorities.

## Data sources and attribution

- NASA EONET API v3 — event metadata and geometry: https://eonet.gsfc.nasa.gov/docs/v3
- Open-Meteo — current weather context: https://open-meteo.com/en/docs
- OpenStreetMap contributors — map tiles: https://www.openstreetmap.org/copyright
- Leaflet — interactive map library: https://leafletjs.com/ (BSD-2-Clause)

Review each provider's current terms and attribution requirements before deployment beyond this prototype. NASA, EUMETSAT, CERN and the hackathon organizer do not endorse this project.

## Tests

`npm test` runs Node's built-in test runner against the data normalization and API-boundary functions. The tests cover valid and invalid coordinates, selecting the latest valid geometry, unsuccessful API responses, and malformed weather payloads. These are unit tests; they do not prove external services are currently reachable.

## Hackathon disclosure

Built for Innovate for Impact 2026. AI assistance was used to help draft and implement code and documentation. An original AI-generated hero illustration is included in assets/terra-signal-hero.png. External APIs, open-source libraries, fonts and map tiles are listed above. No pre-existing project is being represented as newly built.

## Roadmap

- Add a second validated event category and filters.
- Add historical comparisons with explicit time windows and source metadata.
- Add a structured evidence panel with retrieval timestamps and field-level provenance.
- Evaluate usability with student and community feedback before making impact claims.

## License

Project code and original documentation are released under the MIT License. Third-party services, fonts, libraries, map data and the generated illustration remain subject to their applicable terms and notices.
