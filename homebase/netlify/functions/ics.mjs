export default async (req) => {
  if (req.method !== 'POST') return new Response('Nur POST erlaubt', { status: 405 });
  let link = '';
  try { link = String((await req.json()).url || '').trim(); }
  catch { return new Response('Ungültige Anfrage', { status: 400 }); }
  let target;
  try { target = new URL(link.replace(/^webcal:\/\//i, 'https://')); }
  catch { return new Response('Ungültiger Link', { status: 400 }); }
  if (target.protocol !== 'https:' || target.hostname !== 'schedule.swiss.com') {
    return new Response('Nur Links von schedule.swiss.com sind erlaubt', { status: 403 });
  }
  try {
    const res = await fetch(target.toString(), { headers: { 'User-Agent': 'Mozilla/5.0 (Homebase)' } });
    if (!res.ok) return new Response('Abo nicht erreichbar (' + res.status + ')', { status: 502 });
    const text = await res.text();
    if (!text.includes('BEGIN:VCALENDAR')) return new Response('Das ist kein Kalender-Abo', { status: 502 });
    return new Response(text, { headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'no-store' } });
  } catch {
    return new Response('Abo konnte nicht geladen werden', { status: 502 });
  }
};

export const config = { path: '/api/ics' };
