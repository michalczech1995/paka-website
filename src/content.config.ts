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
      rola: z.string(),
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

export const collections = { uczestniczki, wyprawy };
