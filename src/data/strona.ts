// Dane ogólne strony: statystyki, kontakty, media społecznościowe.
// Zmiana wartości tutaj aktualizuje je w każdym miejscu strony, gdzie są używane.

// Pierwsza statystyka („X uczestniczek”) jest liczona automatycznie
// z plików w src/content/uczestniczki — nie trzeba jej tu wpisywać.
export const statystyki = [
  { liczba: '2025', opis: 'rok założenia' },
  { liczba: '6', opis: 'zgrupowań rocznie' },
  { liczba: '1 000 000', opis: 'przewspinanych metrów' },
];

export const kontakt = {
  www: 'https://paka.pza.org.pl',
  telefony: [
    { osoba: 'Alina Szyld', numer: '784 504 421' },
    { osoba: 'Kinga Biernat', numer: '728 392 279' },
  ],
};

export const social = {
  instagram: { nazwa: '@paka_pza', url: 'https://instagram.com/paka_pza' },
  // Uzupełnij adres strony na Facebooku — dopóki jest pusty, na stronie
  // pokazuje się sam napis bez linku.
  facebook: { nazwa: 'PAKa — Facebook', url: '' },
};
