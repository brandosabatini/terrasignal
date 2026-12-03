# TerraSignal — demo video production script

Target length: 3 minutes 15 seconds. Record the browser only after GitHub Pages is enabled and the live data calls have been tested. Keep the browser zoom at 100%, close unrelated tabs, and use a clean window.

## Before recording

- GitHub Pages deployment is configured through the repository's Actions workflow. If the repository has Pages disabled and the workflow cannot enable it, open Settings → Pages and select GitHub Actions as the build source, then re-run the deployment workflow.

- Open the deployed site and confirm the map tiles load.
- Confirm NASA EONET returns live events and the event count is visible.
- Select two different events and confirm the evidence ledger changes for each.
- Confirm Open-Meteo weather loads and its provider timestamp/timezone are shown.
- Test the event search field.
- If any external source is unavailable, do not fake a successful response. Record the honest unavailable state or postpone recording.
- Do not display private accounts, tokens, personal browser bookmarks or unrelated tabs.

## Shot list and narration

### 0:00–0:25 — The problem
**Screen:** Landing page, then scroll to the monitor.

**Narration:**
"Environmental event maps can make a point on a map look more certain than the underlying data really is. A catalog coordinate is not necessarily a fire perimeter, and local weather is not a fire-spread forecast. TerraSignal is built to make that distinction visible."

### 0:25–0:55 — Live source records
**Screen:** Show the event count, map and searchable event list. Refresh once. Search for a short keyword and clear the search.

**Narration:**
"TerraSignal retrieves open wildfire event records from NASA's EONET catalog. Each record is validated before it is shown. The map and searchable list are two ways to inspect the same source records. If the source is unavailable, the application reports that instead of inventing example events."

### 0:55–1:45 — Evidence ledger
**Screen:** Select one event. Show its title, catalog date, evidence ledger and original source link. Open the source in a new tab only if the page loads quickly; otherwise keep the link visible.

**Narration:**
"This is the central feature: the evidence ledger. It exposes the catalog source, geometry type, geometry date and coordinates used for the marker. The original source remains one click away. The coordinate is explicitly described as a catalog geometry point—not a verified fire perimeter."

### 1:45–2:20 — Separate weather context
**Screen:** Show the weather card and provider timestamp/timezone.

**Narration:**
"When an event is selected, TerraSignal requests current weather for that coordinate from Open-Meteo. The provider time and timezone are displayed so the context can be interpreted. These values are not combined into a danger score. They do not predict ignition, fire behaviour, spread or evacuation risk."

### 2:20–2:55 — Engineering and integrity
**Screen:** Briefly show the README evidence model and GitHub Actions test result.

**Narration:**
"The prototype is a static application built with JavaScript modules and Leaflet. The data layer validates coordinates and handles unsuccessful or malformed responses. Automated tests cover geometry handling, API failures and weather provenance. The design principle is simple: show the evidence, preserve its origin and state its limits."

### 2:55–3:15 — Close
**Screen:** Return to the app hero and project title.

**Narration:**
"TerraSignal does not claim to replace emergency services or specialist fire models. It is an evidence-first way to explore public environmental event data. See the signal. Understand the impact."

## Recording and submission checks

- Keep the final video between 2 and 5 minutes.
- Use captions or clear narration; avoid background music that competes with speech.
- Show the actual deployed application, not mockups.
- Include a visible repository link in the Devpost submission.
- Disclose AI assistance and external services accurately.
- Do not claim user testing, measured impact, prediction accuracy or operational readiness unless independently demonstrated.
