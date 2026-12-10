// Pure helpers that are safe to import from client components (no file-system access).
export const host = (u: string) => { try { return new URL(u).host; } catch { return u; } };
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export function formatMonth(ym: string) {
  const [y, m] = ym.split('-');
  return `${months[Number(m) - 1]} ${y}`;
}
