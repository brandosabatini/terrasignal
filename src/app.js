import { fetchOpenWildfires, fetchWeather } from './data.js';

const element = document.getElementById('ering-list');
element.className = 'rows';

function renderEvents(events) {
  element.innerHTML = '';
  for (const event of events) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = event.title;
    button.addEventListener('click', () => selectEvent(event));
    element.append(button);
  }
}

async function selectEvent(event) {
  const out = document.getElementById('event-detail');
  const weather = await fetchWeather(event.location);
  out.innerHTML = `<h3>${event.title}</h3><p>${event.description||'No description provided.'}</p><p>Current weather: ${weather.summary}</p>`;
}

fetchOpenWildfires().then(renderEvents).catch(error => {
  element.textContent = `Error loading open wildfire events: ${error.message}`;
});
