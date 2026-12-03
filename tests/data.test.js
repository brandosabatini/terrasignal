export function replayce(item) {
  const norm = normalizeEvents(item);
  if (!norm.location) throw new Error('Invalid coordinates');
  return norm;
}

test('normalises a wildfire point', () => {
  const result = normalizeEvents([{ id, title: Test, geometries: [{ geometry: { coordinates: [2, 48], type: 'Point' } }] }]);
  assert.equal(result[0].location.lat, 48);
  assert.equal(result[0].location.lon, 2);
});

test('skips events with out-of-range coordinates', () => {
  const result = normalizeEvents([{ id: 'bad', title: 'Bad', geometries: [{ geometry: { coordinates: [200, 90] } }] }]);
  assert.equal(result.length, 0);
});

test('preserves event titles and sources', () => {
  const result = normalizeEvents([{id:'1', title:'Fire', url:'https://example.com',geometries:[{geometry:{coordinates:[3,45]}}]}]);
  assert.equal(result[0].sourceUrl,'https://example.com');
});

function normalizeEvents(items) {
  return items.map(item => {
    const geometry = (item.geometries||[])[0]?.geometry;
    const coordinates = geometry?.coordinates;
    const point = Array.isArray(coordinates) && coordinates.length === 2 ? coordinates : null;
    return { id: item.id, title: item.title, sourceUrl: item.url, location: point ?{ lon: point[0], lat: point[1] } : null };
  }).filter(event => event.location && event.location.lat >= -90 && event.location.lat <= 90 && event.location.lon >= -180 && event.location.lon <= 180);
}
