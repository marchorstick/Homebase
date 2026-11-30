import { getDrive } from '../shared/drive.mjs';
import { json } from '../shared/auth.mjs';
const COORD = /^-?\d{1,2}(\.\d+)?,-?\d{1,3}(\.\d+)?$/;
export default async (req) => {
  const from = (new URL(req.url).searchParams.get('from') || '').trim();
  if (!COORD.test(from)) return json({ error: 'Ungültige Koordinaten' }, 400);
  try { return json(await getDrive(from)); } catch (e) { return json({ error: e.message || 'Fahrzeit nicht verfügbar' }, 502); }
};
export const config = { path: '/api/drive' };
