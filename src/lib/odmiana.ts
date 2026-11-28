// Polska odmiana rzeczownika przez liczbę, np.:
// odmiana(1, ['uczestniczka', 'uczestniczki', 'uczestniczek']) → 'uczestniczka'
// odmiana(3, [...]) → 'uczestniczki', odmiana(14, [...]) → 'uczestniczek'
export function odmiana(n: number, [jedna, kilka, wiele]: [string, string, string]): string {
  if (n === 1) return jedna;
  const r10 = n % 10;
  const r100 = n % 100;
  if (r10 >= 2 && r10 <= 4 && (r100 < 12 || r100 > 14)) return kilka;
  return wiele;
}
