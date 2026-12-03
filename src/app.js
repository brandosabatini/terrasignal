import { fetchWildfireEvents, fetchWeather } from './data.js';
const $ = id => document.getElementById(id);
let map, markers = [], events = [], selectedId = null;
const weatherText = code => ({0:'Clear sky',1:'Mainly clear',2:'Partly cloudy',3:'Overcast',45:'Fog',48:'Depositing rime fog',51:'Light drizzle',53:'Drizzle',55:'Dense drizzle',61:'Slight rain',63:'Rain',65:'Heavy rain',71:'Slight snow',73:'Snow',75:'Heavy snow',80:'Rain showers',81:'Rain showers',82:'Violent rain showers',95:'Thunderstorm'})[code] ?? 'Weather code ' + code;
function initMap(){
  if (!window.L) { $('data-status').textContent='Map library unavailable; event list remains usable.'; return; }
  map=L.map('map',{scrollWheelZoom:false}).setView([25,5],2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
}
function renderEvents(){
  markers.forEach(marker=>marker.remove()); markers=[];
  const list=$('event-list'); list.replaceChildren();
  $('event-count').textContent=String(events.length); $('list-count').textContent=`${events.length} records`;
  if (!events.length) { list.innerHTML='<p class="loading">No open wildfire events were returned by the source at this time.</p>'; return; }
  events.slice(0,30).forEach(event=>{
    const button=document.createElement('button'); button.className='event-row'; button.type='button'; button.dataset.id=event.id;
    const title=document.createElement('strong'); title.textContent=event.title;
    const meta=document.createElement('span'); meta.textContent=`${event.date ? new Date(event.date).toLocaleDateString() : 'Date not supplied'} · ${event.latitude.toFixed(2)}, ${event.longitude.toFixed(2)}`;
    button.append(title,meta); button.addEventListener('click',()=>selectEvent(event)); list.append(button);
    if(map){const marker=L.marker([event.latitude,event.longitude],{icon:L.divIcon({className:'',html:'<span class="fire-marker"></span>',iconSize:[18,18],iconAnchor:[9,9]})}).addTo(map);marker.bindPopup(`<strong>${escapeHtml(event.title)}</strong><br><a href="${escapeHtml(event.source)}" target="_blank" rel="noopener">Source record</a>`);marker.on('click',()=>selectEvent(event));markers.push(marker);}
  });
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
async function selectEvent(event){
  selectedId=event.id; document.querySelectorAll('.event-row').forEach(row=>row.setAttribute('aria-pressed',String(row.dataset.id===selectedId)));
  $('detail-empty').hidden=true; $('detail-content').hidden=false;
  $('detail-category').textContent=event.category.toUpperCase(); $('detail-title').textContent=event.title;
  $('detail-date').textContent=event.date ? `Catalog date: ${new Date(event.date).toLocaleString()}` : 'Catalog date not supplied';
  $('detail-description').textContent=event.description; $('source-link').href=event.source;
  $('weather-temp').textContent='—'; $('weather-label').textContent='Loading local weather…'; $('weather-sub').textContent='Weather is contextual information, not a fire-danger forecast.';
  if(map) map.flyTo([event.latitude,event.longitude],Math.max(map.getZoom(),5),{duration:.7});
  try{const weather=await fetchWeather(event.latitude,event.longitude);if(selectedId!==event.id)return;$('weather-temp').textContent=`${Math.round(weather.temperature_2m)}°C`;$('weather-label').textContent=weatherText(weather.weather_code);$('weather-sub').textContent=`Humidity ${weather.relative_humidity_2m}% · Wind ${weather.wind_speed_10m} km/h · Current conditions`;}catch(error){if(selectedId!==event.id)return;$('weather-label').textContent='Weather unavailable';$('weather-sub').textContent=error.message;}
}
async function loadEvents(){
  $('data-status').textContent='Fetching NASA EONET event catalog…'; $('status-dot').style.background='var(--gold)'; $('status-dot').style.boxShadow='none'; $('refresh').disabled=true;
  try{events=await fetchWildfireEvents();renderEvents();$('data-status').textContent='Live catalog connected · NASA EONET';$('status-dot').style.background='var(--teal)';$('status-dot').style.boxShadow='0 0 12px #55d7c4';}
  catch(error){$('event-count').textContent='—';$('event-list').innerHTML=`<p class="error">Live catalog unavailable: ${escapeHtml(error.message)}. Check your connection and retry. No fabricated events are shown.</p>`;$('data-status').textContent='Public data connection unavailable';$('status-dot').style.background='#ffbd69';}
  finally{$('refresh').disabled=false;}
}
initMap();$('refresh').addEventListener('click',loadEvents);loadEvents();