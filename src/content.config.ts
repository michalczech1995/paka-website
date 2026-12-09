// Definicje "kolekcji treści" — czyli jakie pola musi mieć każdy plik
// w folderach src/content/uczestniczki i src/content/wyprawy.
// Jeśli w pliku zabraknie wymaganego pola albo będzie literówka w nazwie pola,
// `npm run build` pokaże czytelny błąd.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const uczestniczki = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/uczestniczki' }),
  schema: ({ image }) =>
    z.object({
      imie: z.string(),
      kolejnosc: z.number(),
      // rola (zawód) — nie jest teraz pokazywana na stronie, zostaje w plikach na przyszłość
      rola: z.string().optional(),
      zdjecie: image(),
      opisZdjecia: z.string(),
      cytat: z.string(),
      wyroznionaDroga: z.object({
        nazwa: z.string(),
        opis: z.string(),
      }),
      tytulPrzejsc: z.string().default('Najlepsze przejścia'),
      przejscia: z.array(z.string()),
      // ukryta: true — uczestniczka nie pojawi się na stronie (np. tymczasowo)
      ukryta: z.boolean().default(false),
    }),
});

const wyprawy = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/wyprawy' }),
  schema: ({ image }) =>
    z.object({
      tytul: z.string(),
      // rok — wyjazd trafia do zakładki z tym rokiem; bez roku (albo status "planowana") → zakładka „W planach”
      rok: z.number().optional(),
      kolejnosc: z.number(),
      // najblizsza = wyróżniona, ciemna karta
      status: z.enum(['zrealizowana', 'najblizsza', 'planowana']),
      etykieta: z.string(),
      drogi: z.array(z.string()).default([]),
      kierunki: z
        .array(z.object({ miejsce: z.string(), kraj: z.string() }))
        .default([]),
      zdjecia: z
        .array(z.object({ plik: image(), opis: z.string() }))
        .default([]),
      ukryta: z.boolean().default(false),
    }),
});

// ---------- Wersja angielska ----------
// Pliki w src/content/en/uczestniczki i src/content/en/wyprawy mają TAKĄ SAMĄ nazwę jak polskie
// i zawierają tylko przetłumaczone teksty. Zdjęcia, kolejność, rok itp. biorą się z polskiego pliku.
// Brakujące pole (albo brak całego pliku) = na angielskiej stronie pokaże się tekst polski.

const uczestniczkiEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/uczestniczki' }),
  schema: z.object({
    opisZdjecia: z.string().optional(),
    cytat: z.string().optional(),
    // opis wyróżnionej drogi (nazwa drogi zostaje z polskiego pliku)
    wyroznionaDroga: z.string().optional(),
    tytulPrzejsc: z.string().optional(),
    przejscia: z.array(z.string()).optional(),
  }),
});

const wyprawyEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/en/wyprawy' }),
  schema: z.object({
    tytul: z.string().optional(),
    etykieta: z.string().optional(),
    // opisy zdjęć w tej samej kolejności co w polskim pliku
    opisyZdjec: z.array(z.string()).optional(),
    kierunki: z.array(z.object({ miejsce: z.string(), kraj: z.string() })).optional(),
  }),
});

export const collections = { uczestniczki, wyprawy, uczestniczkiEn, wyprawyEn };
