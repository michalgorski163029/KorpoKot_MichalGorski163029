import { query } from '../../../../lib/db';
import { validate, values } from '../../../../lib/validation';
export const runtime = 'nodejs';
const missing = () => Response.json({error:'Nie znaleziono kota'},{status:404});
async function idOf(context) { const {id} = await context.params; return /^\d+$/.test(id) && Number.isSafeInteger(Number(id)) ? Number(id) : -1; }
export async function GET(request,context) { const id=await idOf(context); const cat=query(db=>db.prepare('SELECT * FROM cats WHERE id=?').get(id)); return cat ? Response.json(cat) : missing(); }
export async function PUT(request,context) {
  const id=await idOf(context); const data=await request.json().catch(()=>null); const error=validate(data);
  if(error) return Response.json({error},{status:400});
  const cat=query(db=>{const result=db.prepare('UPDATE cats SET name=?,position=?,department=?,status=? WHERE id=?').run(...values(data),id); return result.changes ? db.prepare('SELECT * FROM cats WHERE id=?').get(id) : null;});
  return cat ? Response.json(cat) : missing();
}
export async function DELETE(request,context) { const id=await idOf(context); const result=query(db=>db.prepare('DELETE FROM cats WHERE id=?').run(id)); return result.changes ? new Response(null,{status:204}) : missing(); }
