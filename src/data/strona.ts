// Dane ogólne strony: statystyki, kontakty, media społecznościowe.
// Zmiana wartości tutaj aktualizuje je w każdym miejscu strony, gdzie są używane.

// Pierwsza statystyka („X uczestniczek”) jest liczona automatycznie
// z plików w src/content/uczestniczki — nie trzeba jej tu wpisywać.
// `opisEn` to tekst na angielskiej wersji strony.
// Liczba uczestniczek w różowym pasku i w nagłówku „N kobiet, jeden cel”.
// Wpisana liczba ma pierwszeństwo (np. gdy nie wszystkie mają jeszcze kartę na stronie).
// Ustaw `null`, żeby liczyła się sama z plików w src/content/uczestniczki.
export const liczbaUczestniczek: number | null = 17;

export const statystyki = [
  { liczba: '2025', opis: 'rok założenia', opisEn: 'year founded' },
  { liczba: '~6', opis: 'zgrupowań rocznie', opisEn: 'climbing trips a year' },
];

// Lata z planowanymi wyjazdami — ich zakładki przy „Wyjazdach” mają inny styl (przerywana różowa ramka)
// i pokazują się od razu, nawet zanim dodacie do nich wyjazdy.
export const lataPlanowane = [2027];

export const kontakt = {
  // Adres strony www (np. 'https://paka.pza.org.pl'). Gdy pusty — w „Kontakcie” się nie pokazuje.
  www: '',
  // Adres e-mail do kontaktu (np. dla sponsorów). Gdy pusty — na stronie się nie pokazuje.
  email: 'paka@pza.org.pl',
  telefony: [
    { osoba: 'Kinga Biernat', numer: '728 392 279' },
    { osoba: 'Alina Szyld', numer: '784 504 421' },
  ],
};

// Partnerzy pokazywani w stopce („Wspierają nas”).
// Gdy będziecie mieć pliki z logotypami, można je dodać (zapytaj Claude'a).
export const partnerzy = [
  { nazwa: 'Polski Związek Alpinizmu', nazwaEn: 'Polish Mountaineering Association', url: 'https://pza.org.pl' },
  { nazwa: 'Ministerstwo Sportu i Turystyki', nazwaEn: 'Ministry of Sport and Tourism', url: 'https://www.gov.pl/web/sport' },
];

export const social = {
  instagram: { nazwa: '@paka_pza', url: 'https://instagram.com/paka_pza' },
  // Gdy `url` jest pusty, na stronie pokazuje się sam napis bez linku.
  facebook: { nazwa: 'PAKa — Facebook', url: 'https://www.facebook.com/profile.php?id=61581744434964' },
};

// Sekcja „Inicjatywy”: link do grupy na Facebooku dla dziewczyn spoza kadry.
// Gdy pusty — przycisk „Dołącz do grupy” się nie pokazuje.
export const grupaFacebook = 'https://www.facebook.com/groups/1642792360099939/';
