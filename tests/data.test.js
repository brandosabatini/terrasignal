import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeEonetEvent, fetchWildfireEvents, fetchWeather } from '../src/data.js';

test('normalizes valid EONET point geometry',()=>{
  const event={id:'E1',title:'Test fire',categories:[{title:'Wildfires'}],geometry:[{date:'2026-12-01T00:00:00Z',type:'Point',coordinates:[7.2,46.1]}],sources:[{url:'https://example.org/event'}]};
  const result=normalizeEonetEvent(event);
  assert.equal(result.latitude,46.1);assert.equal(result.longitude,7.2);assert.equal(result.title,'Test fire');assert.equal(result.source,'https://example.org/event');
});
test('rejects missing geometry and invalid coordinates',()=>{
  assert.equal(normalizeEonetEvent({geometry:[]}),null);
  assert.equal(normalizeEonetEvent({geometry:[{coordinates:[999,0]}]}),null);
});
test('uses the latest valid geometry point',()=>{
  const result=normalizeEonetEvent({geometry:[{date:'a',coordinates:[1,2]},{date:'b',coordinates:[3,4]}]});
  assert.equal(result.latitude,4);assert.equal(result.longitude,3);assert.equal(result.date,'b');
});
test('rejects unsuccessful EONET response',async()=>{
  await assert.rejects(()=>fetchWildfireEvents(async()=>({ok:false,status:503})),/HTTP 503/);
});
test('validates weather response',async()=>{
  const result=await fetchWeather(45,7,async()=>({ok:true,json:async()=>({current:{temperature_2m:12,relative_humidity_2m:60,wind_speed_10m:5,weather_code:1}})}));
  assert.equal(result.temperature_2m,12);
  await assert.rejects(()=>fetchWeather(45,7,async()=>({ok:true,json:async()=>({})})),/missing current temperature/);
});