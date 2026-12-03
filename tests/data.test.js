import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeEonetEvent, fetchWildfireEvents, fetchWeather } from '../src/data.js';

test('normalizes valid EONET point geometry and retains evidence metadata', () => {
  const event = {
    id:'E1', title:'Test fire', categories:[{title:'Wildfires'}],
    geometry:[{date:'2026-12-01T00:00:00Z',type:'Point',coordinates:[7.2,46.1]}],
    sources:[{id:'NASA EONET',url:'https://example.org/event'}]
  };
  const result = normalizeEonetEvent(event);
  assert.equal(result.latitude,46.1);
  assert.equal(result.longitude,7.2);
  assert.equal(result.title,'Test fire');
  assert.equal(result.source,'https://example.org/event');
  assert.equal(result.geometryType,'Point');
  assert.equal(result.sourceTitle,'NASA EONET');
});

test('rejects missing geometry and invalid coordinates', () => {
  assert.equal(normalizeEonetEvent({geometry:[]}),null);
  assert.equal(normalizeEonetEvent({geometry:[{coordinates:[999,0]}]}),null);
  assert.equal(normalizeEonetEvent({geometry:[{coordinates:[0,91]}]}),null);
});

test('uses the latest valid geometry point, not a later invalid point', () => {
  const result = normalizeEonetEvent({geometry:[
    {date:'a',type:'Point',coordinates:[1,2]},
    {date:'invalid',type:'Point',coordinates:[999,2]},
    {date:'b',type:'Point',coordinates:[3,4]}
  ]});
  assert.equal(result.latitude,4);
  assert.equal(result.longitude,3);
  assert.equal(result.date,'b');
});

test('replaces unsafe or malformed event source URLs with the official catalog', () => {
  const unsafe = normalizeEonetEvent({
    title:'Unsafe source',
    geometry:[{coordinates:[1,2]}],
    sources:[{url:'javascript:alert(1)'}]
  });
  assert.equal(unsafe.source,'https://eonet.gsfc.nasa.gov/');
  const malformed = normalizeEonetEvent({
    title:'Malformed source',
    geometry:[{coordinates:[1,2]}],
    sources:[{url:'not a URL'}]
  });
  assert.equal(malformed.source,'https://eonet.gsfc.nasa.gov/');
});

test('rejects unsuccessful EONET response', async () => {
  await assert.rejects(() => fetchWildfireEvents(async () => ({ok:false,status:503})),/HTTP 503/);
});

test('rejects malformed EONET response shape', async () => {
  await assert.rejects(() => fetchWildfireEvents(async () => ({ok:true,json:async()=>({})})),/response shape/);
});

test('validates weather response and preserves provider provenance', async () => {
  const result = await fetchWeather(45,7,async () => ({
    ok:true,
    json:async () => ({
      current:{temperature_2m:12,relative_humidity_2m:60,wind_speed_10m:5,weather_code:1,time:'2026-12-03T14:00'},
      current_units:{temperature_2m:'°C'},
      timezone:'Europe/Paris'
    })
  }));
  assert.equal(result.current.temperature_2m,12);
  assert.equal(result.timezone,'Europe/Paris');
  assert.equal(result.time,'2026-12-03T14:00');
  await assert.rejects(() => fetchWeather(45,7,async () => ({ok:true,json:async()=>({})})),/missing current temperature/);
});

test('rejects invalid coordinates before requesting weather', async () => {
  let requested = false;
  await assert.rejects(() => fetchWeather(91,7,async () => {
    requested = true;
    return {ok:true,json:async()=>({})};
  }),/valid geographic coordinates/);
  assert.equal(requested,false);
});
