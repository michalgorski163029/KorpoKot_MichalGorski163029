export const statuses = ['Pracuje', 'Śpi', 'Udaje pracę', 'Sabotuje firmę'];
export function validate(data) {
  if (!data || typeof data !== 'object') return 'Niepoprawne dane';
  for (const field of ['name','position','department']) {
    if (typeof data[field] !== 'string' || !data[field].trim() || data[field].trim().length > 100) return `Pole ${field} musi mieć od 1 do 100 znaków`;
  }
  if (!statuses.includes(data.status)) return 'Niepoprawny status';
  return null;
}
export function values(data) { return [data.name.trim(),data.position.trim(),data.department.trim(),data.status]; }
