const HANGUL_START = /^[ᄀ-ᇿ㄰-㆏가-힯]/;

export function getInitials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  if (HANGUL_START.test(trimmed)) return trimmed[0];
  const parts = trimmed.split(/\s+/);
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? '') : '';
  return `${first}${last}`.toUpperCase();
}
