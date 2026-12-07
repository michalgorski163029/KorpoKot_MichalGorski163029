import { query } from '../../../lib/db';
import { validate, values } from '../../../lib/validation';
export const runtime = 'nodejs';
export function GET() { return Response.json(query(db => db.prepare('SELECT * FROM cats ORDER BY id DESC').all())); }
export async function POST(request) {
  const data = await request.json().catch(() => null);
  const error = validate(data);
  if (error) return Response.json({error}, {status:400});
  const cat = query(db => { const result = db.prepare('INSERT INTO cats (name,position,department,status) VALUES (?,?,?,?)').run(...values(data)); return db.prepare('SELECT * FROM cats WHERE id=?').get(result.lastInsertRowid); });
  return Response.json(cat,{status:201});
}
