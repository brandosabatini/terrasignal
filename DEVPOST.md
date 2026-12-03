# Devpost submission draft — TerraSignal

## Project title
TerraSignal

## Tagline
See the signal. Understand the impact.

## Elevator pitch
TerraSignal turns public wildfire event records into traceable environmental briefings. It connects a map location to its original catalog record, exposes the geometry and date behind the marker, and adds separately labelled local weather context—without pretending that context is a fire forecast.

## Inspiration
Public environmental data is valuable, but a map marker alone can create a false sense of certainty. I wanted to build a tool that makes the evidence behind an environmental signal as visible as the signal itself. I am a student at Luleå University of Technology, and my professional background includes scientific-computing infrastructure at CERN and earlier data-centre and Earth-observation operations experience at EUMETSAT. Those experiences shaped my focus on reliability, provenance and operational clarity. TerraSignal is an independent student project, not an official product of either organization.

## What it does
TerraSignal focuses on open wildfire events. It retrieves NASA EONET event records, validates their coordinates, displays them on an interactive map and searchable list, and links each event to its original source. Selecting an event opens an evidence ledger showing the source, geometry type, catalog geometry date and coordinates. It then requests current weather conditions for that coordinate from Open-Meteo, displaying the provider time and timezone separately.

The product makes three layers explicit:
- **Catalog evidence:** what the public event record reports.
- **Environmental context:** current weather for the selected coordinate.
- **Interpretation boundary:** what these inputs do not establish.

## How we built it
The prototype is a static web application built with HTML, CSS and JavaScript ES modules. A data layer normalizes EONET geometry and validates API responses. Leaflet provides the interactive map, OpenStreetMap provides map tiles, and Open-Meteo supplies on-demand weather context. Node's built-in test runner checks data normalization, invalid coordinates, API failure handling and weather provenance. There is no backend, user account or required API key.

## What makes it different
TerraSignal is designed around evidence provenance rather than a black-box risk score. It does not imply that a catalog coordinate is a fire perimeter or that local weather predicts fire spread. The selected event's source and geometry metadata are inspectable in the interface, and weather is kept visibly separate from catalog evidence.

## Challenges we ran into
The main challenge was avoiding false certainty. A natural-event catalog point is not necessarily a fire perimeter or a direct thermal-detection coordinate. Weather at a coordinate does not establish fire behaviour. We therefore separate the source record, contextual weather and explanatory limitations, and avoid unsupported risk scores or fabricated fallback data.

## Accomplishments that we're proud of
We built an end-to-end path from an open event catalog to a map, searchable source-linked records, an evidence ledger and contextual weather retrieval. We also made scientific limitations part of the user experience rather than burying them in fine print.

## What we learned
A useful environmental tool must do more than visualize data. It must preserve provenance, communicate uncertainty, handle missing or malformed data and make it easy to inspect the original source.

## What's next
Future work could add historical event comparisons, additional event categories, a richer evidence timeline and usability evaluation with potential users. Any expansion will retain clear source attribution and distinguish observed data from interpretation.

## Built with
JavaScript, HTML, CSS, Leaflet, NASA EONET API, Open-Meteo API, OpenStreetMap and Node.js test runner.

## Acknowledgments and AI disclosure
AI-assisted tools were used for code and documentation drafting and implementation support. The hero illustration was generated specifically for this project using an image-generation tool. NASA EONET, Open-Meteo, OpenStreetMap, Leaflet and Google Fonts are external data/services/assets; see the repository README for links and attribution notes. No affiliation or endorsement by NASA, EUMETSAT, CERN or the hackathon organizer is implied.

## Demo video plan (2–5 minutes)
1. **Problem (0:00–0:25):** Explain why a map marker without provenance can mislead.
2. **Live catalog (0:25–1:00):** Refresh NASA EONET events and search the event list.
3. **Evidence ledger (1:00–1:45):** Select an event and show source, geometry type, catalog date and coordinates.
4. **Weather context (1:45–2:20):** Show Open-Meteo conditions, provider time and timezone; explain that this is not a fire forecast.
5. **Integrity and engineering (2:20–3:00):** Show failure handling, tests and the limitations in README.

Record only after verifying the live application and external APIs in a browser. Do not claim prediction accuracy, user impact or emergency readiness without evaluation.
