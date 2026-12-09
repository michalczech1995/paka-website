// Wersje językowe strony: polska (adres „/”) i angielska (adres „/en/”).
// Każdy komponent sprawdza język po adresie strony i wybiera odpowiednie teksty.
export type Jezyk = 'pl' | 'en';

export function jezyk(url: URL): Jezyk {
  return url.pathname.startsWith('/en') ? 'en' : 'pl';
}

// Angielska odmiana przez liczbę: liczba(1, 'woman', 'women') → 'woman'
export const liczbaEn = (n: number, jedna: string, wiele: string) => (n === 1 ? jedna : wiele);
