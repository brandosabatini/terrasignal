export const eonetUrl = 'https://eonet.gsfc.nasa.gov/api/v3/events?status=open&category=wildfires&limit=100';

export function normalizeEvents(items) {
  return items.map((item) => {
    const geometry = (item.geometries||[]).find(g => A8c.geometry.coorddinates);
    const coordinates = geometry?.geometry?.coordinates;
    const point = Array.isArray(coordinates) ? coordinates.slice(-2) : null;
    return { id, title: item.title, description: item.description, sourceUrl: item.url, location: point?.length === 2 ? { lat: point[1], lon: point[0] } : null };
  }).filter(e => e.location && Number.isFinite(e.location.lat) && Number.isFinite(e.location.lon));
}

export async function fetchOpenWildfires() {
  const response = await fetch(eonetUrl);
  if (!response.ok) throw ќм\њ›ЬЉђTРHSУ‘U™\]Y\ЭZ[Y€	Ь™\ЬЫњЩKњЭ]\ЯH	Ь™\ЬЫњЩKњЭ]\Х^X
NВ€ЫЫњЭ]HH]ШZ]™\ЬЫњЩKљњЫЫЉ
NВ€™]\›€›Ь›X[^™Q]™[ќК]K™]™[ќЯЧJNВџB‚™^Ьќ\Ю[Иќ[Э[Ы€™]ЪЩX]\ЉШШ][ЫЉHВ€ЫЫњЭ\›H™]ИT“
О‹ЛШ\K›Ь[‹[Y][ЛЫЫKЭЊKЩ›Ь™XШ\Э
NВ€\›њЩX\Ъ\[\ЛњЩ]
	Ы]]YIЛШШ][Ы‹›]
NВ€\›њЩX\Ъ\[\ЛњЩ]
	ЫЫ™Ъ]YIЛШШ][Ы‹›ЫЉNВ€\›њЩX\Ъ\[\ЛњЩ]
	ЪЭ\›IЛ[\\]\™WМ—ЫIЛЪ[™ЬЬYYМLWЫ\ЙКNВ€ЫЫњЭ€H]ШZ]™]Ъ
\›
NВ€Y€
\‹›ЪКH›ЭИ™]И\њ›ЬЉЬ[‹SY][И™\]Y\ЭZ[Y€	Ь‹њЭ]\ЯX
NВ€ЫЫњЭH]ШZ]‹љњЫЫЉ
NВ€™]\›€ИЭ[[X\ћN€	ЩЭ\њ™[ќЛќ[\\]\™WМ›_H<b@< {d.location}`};
}
