# Devpost submission draft — TerraSignal

## Project title
TerraSignal

## Elevator pitch
Turn public satellite-event records into traceable wildfire briefings, with map-based exploration, source links and local weather context—without hiding uncertainty.

## Inspiration
Environmental events are visible in public scientific catalogs, but the evidence is often separated from the context people need to understand it. I wanted to make the path from an observation to an understandable explanation clearer. I am currently a student at Luleå University of Technology. My professional background includes scientific-computing infrastructure at CERN and earlier data-centre and Earth-observation operations experience at EUMETSAT. Those experiences made me attentive to data reliability, provenance and operational clarity. TerraSignal is my independent student project; it is not an official product of either organization.

## What it does
TerraSignal focuses on open wildfire events. It retrieves event records from NASA's EONET API, validates their coordinates, places them on an interactive map, and presents the original source record. When a user selects an event, it requests current weather conditions for that coordinate from Open-Meteo. The interface labels weather as context—not a fire-danger forecast—and explains the limitations of catalog coordinates.

## How we built it
I built the prototype as a static web application using HTML, CSS and JavaScript ES modules. A small data layer normalizes EONET event geometry and validates API responses. Leaflet provides the interactive map, OpenStreetMap provides map tiles, and Open-Meteo supplies on-demand weather context. Node's built-in test runner covers data normalization and API-boundary behaviour. There is no backend, user account, or required API key.

## Challenges we ran into
My key design challenge was avoiding false certainty. A natural-event catalog point is not necessarily a fire perimeter or a direct thermal-detection coordinate. Weather at a coordinate does not establish fire behaviour. We therefore separate the source record, contextual weather and explanatory limitations, and avoid unsupported risk scores or fabricated fallback data.

## Accomplishments that we're proud of
I built a working path from a public event catalog to a map, a source-linked event detail view and contextual weather retrieval. We also made scientific limitations part of the interface rather than burying them in fine print.

## What we learned
A useful environmental tool must do more than visualize data. It must preserve provenance, communicate uncertainty, handle missing or malformed data, and make it easy to inspect the original source.

## What's next for TerraSignal
I plan to add more event categories, historical comparisons, a field-level evidence panel and usability evaluation with potential users. Any expansion will retain clear source attribution and distinguish observed data from interpretation.

## Built with
JavaScript, HTML, CSS, Leaflet, NASA EONET API, Open-Meteo API, OpenStreetMap, Node.js test runner

## Acknowledgments and AI disclosure
AI-assisted tools were used for code and documentation drafting and implementation support. The hero illustration was generated specifically for this project using an image-generation tool. NASA EONET, Open-Meteo, OpenStreetMap, Leaflet and Google Fonts are external data/services/assets; see the repository README for links and attribution notes. No affiliation or endorsement by NASA, EUMETSAT, CERN or the hackathon organizer is implied.

## Demo video checklist (record 2–5 minutes)
1. Show the landing page and explain the problem in 15–20 seconds.
2. Refresh the live event catalog and explain the source.
3. Select an event on the map and show its original record link.
4. Show weather context and explicitly explain what it does not mean.
5. Show the tests and README data-integrity limitations.

Do not claim live API functionality in the final video unless it is working during recording. Do not claim user impact, prediction accuracy, or emergency readiness without evaluation.
