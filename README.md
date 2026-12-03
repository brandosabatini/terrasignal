# TerraSignal

<https://brandosabatini.github.io/terrasignal/>

**[🚀 OPEN THE LIVE TERRASIGNAL DEMO](https://brandosabatini.github.io/terrasignal/)** · [View source code](https://github.com/brandosabatini/terrasignal)

[![Test TerraSignal](https://github.com/brandosabatini/terrasignal/actions/workflows/test.yml/badge.svg)](https://github.com/brandosabatini/terrasignal/actions/workflows/test.yml)

**See the signal. Understand the impact.**

TerraSignal is an original student hackathon prototype for evidence-linked environmental intelligence. Its first use case is open wildfire events: explore public NASA EONET records, inspect the source and geometry metadata, and request current weather context for the selected coordinate.

> **Important:** TerraSignal is an awareness and exploration prototype. It is not an emergency-response system, fire-spread model, official satellite product, or substitute for local authorities.

## Why it is different

Most map interfaces emphasize the marker. TerraSignal emphasizes the evidence behind it. Each selected event exposes its catalog source, geometry type, observation date and coordinates alongside a direct source link. Weather is shown in a separate context panel with provider time and timezone. The interface deliberately avoids collapsing observations and context into an unsupported danger score.

## What the prototype does

- Retrieves open wildfire event records from NASA EONET API v3.
- Validates geographic coordinates and skips invalid geometry rather than plotting it.
- Displays event locations on an interactive OpenStreetMap-based map.
- Provides a searchable event list and source-linked event details.
- Shows evidence metadata: source, geometry type, catalog geometry date and coordinates.
- Fetches current weather context from Open-Meteo when an event is selected.
- Shows weather provider time and timezone separately from the event record.
- Handles unavailable or malformed API responses without inventing sample events.

## Run locally

Requirements: Node.js 18+ (tests) and Python 3 (static development server). A network connection is required for live APIs, map tiles and CDN assets.

```bash
npm test
npm run serve
```

Open http://localhost:8000.

## Deploy with GitHub Pages

The repository includes a GitHub Actions deployment workflow. Before its first deployment, open the repository **Settings → Pages**, set the build and deployment source to **GitHub Actions**, and save. Then open **Actions → Deploy TerraSignal to GitHub Pages** and run the workflow, or push a new commit to `main`. The deployed URL will be shown in the workflow run summary and the `github-pages` environment.

## Architecture

The browser runs the interface and Leaflet map. The data module retrieves open wildfire events from NASA EONET API v3 and current weather from the Open-Meteo Forecast API. OpenStreetMap supplies map tiles. The application is static: no backend, account, API key or user data collection is required for the current prototype.

## Evidence model and limitations

1. **Catalog record:** NASA EONET supplies event metadata and geometry. TerraSignal links to the original record.
2. **Geometry:** The interface displays the latest valid coordinate supplied in the event geometry. The coordinate is a catalog location, not a verified fire perimeter or complete event footprint.
3. **Weather context:** Open-Meteo supplies current conditions for the selected coordinate. Weather does not establish fire behaviour, ignition probability, evacuation risk or future spread.
4. **Interpretation:** The prototype does not calculate a fire-danger score or use a machine-learning model or generative-AI inference at runtime.
5. **Decision boundary:** This is not suitable for emergency decisions. Consult official emergency services and local authorities.

## Data sources and attribution

- NASA EONET API v3 — https://eonet.gsfc.nasa.gov/docs/v3
- Open-Meteo — https://open-meteo.com/en/docs
- OpenStreetMap contributors — https://www.openstreetmap.org/copyright
- Leaflet — https://leafletjs.com/ (BSD-2-Clause)

Review each provider's current terms and attribution requirements before deployment beyond this prototype. NASA, EUMETSAT, CERN and the hackathon organizer do not endorse this project.

## Tests

`npm test` runs Node's built-in test runner against the data normalization and API-boundary functions. Tests cover evidence metadata retention, invalid coordinates, selection of the latest valid geometry, unsuccessful and malformed EONET responses, and weather validation/provenance. Unit tests do not prove external services are currently reachable.

## Hackathon disclosure

Built for Innovate for Impact 2026. AI-assisted tools were used for code and documentation drafting and implementation support. An original AI-generated hero illustration was created specifically for this project. External APIs, open-source libraries, fonts and map tiles are listed above. No pre-existing project is being represented as newly built.

## License

This repository uses the GNU General Public License v3.0, matching the existing LICENSE file. Third-party services, fonts, libraries and map data remain subject to their applicable terms.
