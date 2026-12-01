import { getDrive } from '../shared/drive.mjs';
import { json } from '../shared/auth.mjs';
const COORD = /^-?\d{1,2}(\.\d+)?,-?\d{1,3}(\.\d+)?$/;
export default async (req) => {
  const from = (new URL(req.url).searchParams.get('from') || '').trim();
  if (!COORD.test(from)) return json({ error: 'Ungültige Koordinaten' }, 400);
  const key = (req.headers.get('x-tomtom-key') || '').trim();
  if (key && !/^[A-Za-z0-9]{16,64}$/.test(key)) return json({ error: 'TomTom-Schlüssel ungültig' }, 400);
  try { return json(await getDrive(from, key)); } catch (e) { return json({ error: e.message || 'Fahrzeit nicht verfügbar' }, 502); }
};
export const config = { path: '/api/drive' };
