import { TOMTOM_KEY } from './config.mjs';
export const ZRH = '47.4502,8.5618';
export async function getDrive(from, to = ZRH) {
  const key = TOMTOM_KEY || process.env.TOMTOM_KEY;
  if (key) {
    const r = await fetch('https://api.tomtom.com/routing/1/calculateRoute/' + from + ':' + to +
      '/json?traffic=true&travelMode=car&routeType=fastest&departAt=now&key=' + encodeURIComponent(key));
    if (!r.ok) throw new Error('TomTom antwortet nicht (' + r.status + ')');
    const s = (await r.json()).routes[0].summary;
    return { minutes: Math.round(s.travelTimeInSeconds / 60), delay: Math.round((s.trafficDelayInSeconds || 0) / 60), km: Math.round(s.lengthInMeters / 1000), live: true };
  }
  const [fa, fo] = from.split(','), [ta, tl] = to.split(',');
  const r = await fetch('https://router.project-osrm.org/route/v1/driving/' + fo + ',' + fa + ';' + tl + ',' + ta + '?overview=false');
  if (!r.ok) throw new Error('Routenserver antwortet nicht (' + r.status + ')');
  const rt = (await r.json()).routes[0];
  return { minutes: Math.round(rt.duration / 60), delay: 0, km: Math.round(rt.distance / 1000), live: false };
}
