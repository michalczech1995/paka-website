# Strona PAKa — instrukcje dla Claude

Strona grupy **PAKa — Polski Alpinizm Kobiecy** (działa w ramach PZA). Jednostronicowa strona statyczna w **Astro 7**, hostowana na **Vercel**.

## Z kim pracujesz

Osoba, która zwykle prosi o zmiany, **nie jest programistką**. Dlatego:

- Rozmawiaj **po polsku**, prostym językiem, bez żargonu. Gdy musisz użyć terminu (commit, gałąź, deploy), wyjaśnij go jednym zdaniem przy pierwszym użyciu.
- Nie pokazuj długich fragmentów kodu, jeśli nie prosi. Opisz **co się zmieni na stronie**, nie w kodzie.
- Po każdej zmianie powiedz krótko, co zrobiłeś, i zaproponuj następny krok (np. „Chcesz zobaczyć podgląd?” albo „Zapisać tę wersję?”).
- Jeśli prośba jest niejasna (np. „zmień zdjęcie” bez wskazania którego), dopytaj, zanim zaczniesz.
- Nigdy nie rób rzeczy nieodwracalnych (force push, usuwanie gałęzi, `git reset --hard`, usuwanie plików, których nie tworzyłeś w tej rozmowie) bez wyraźnej zgody.

## Pierwsze uruchomienie („przygotuj projekt do pracy”)

1. Sprawdź `node --version` (wymagane ≥ 22.23). Jeśli Node'a brakuje albo jest za stary, wyjaśnij, jak zainstalować wersję LTS z https://nodejs.org, i poczekaj.
2. Sprawdź `gh auth status`. Jeśli osoba nie jest zalogowana, poproś, żeby w terminalu VS Code uruchomiła `gh auth login` (GitHub.com → HTTPS → Yes → Login with a web browser). Tego polecenia nie da się wykonać za nią, bo wymaga logowania w przeglądarce.
3. `npm install`.
4. Przełącz się na gałąź `praca` (patrz niżej).
5. Uruchom podgląd (skill `/podglad`).

## Trzy podstawowe czynności

Dla nich są gotowe skille w [.claude/skills/](.claude/skills/). Używaj ich także wtedy, gdy ktoś prosi o to swoimi słowami.

| Prośba (przykłady) | Skill | Co robi |
|---|---|---|
| „pokaż podgląd”, „uruchom stronę”, „chcę zobaczyć zmiany” | `/podglad` | uruchamia stronę lokalnie na http://localhost:4321 |
| „zapisz”, „wrzuć wersję”, „zapisz zmiany na repo” | `/zapisz` | sprawdza, czy strona się buduje, robi commit i wysyła na GitHub (gałąź `praca`) |
| „deploy na test”, „wrzuć na serwer testowy”, „opublikuj” | `/deploy-test` | przenosi zapisane zmiany na gałąź `main`, Vercel publikuje je na serwerze testowym |

## Gałęzie i publikacja

- **`praca`** to gałąź robocza. Tu trafiają wszystkie zmiany i zapisane wersje. Vercel jej **nie** publikuje (ustawione w [vercel.json](vercel.json)).
- **`main`** to to, co jest na **serwerze testowym** (Vercel, produkcja projektu). Każdy push na `main` = automatyczna publikacja w ~1 minutę.
- Na początku każdej sesji upewnij się, że jesteś na gałęzi `praca` i masz najnowszą wersję (`git checkout praca && git pull`). Jeśli gałąź `praca` lokalnie nie istnieje, utwórz ją z `origin/praca` (albo z `main`, jeśli na GitHubie też jej nie ma).
- Nie commituj bezpośrednio na `main`. Na `main` trafia tylko scalenie z `praca` przez `/deploy-test`.
- Adres serwera testowego jest w [README.md](README.md) w sekcji „Adresy”.

## Gdzie co jest

```
src/
  content/
    uczestniczki/      ← jedna uczestniczka = plik .md + zdjęcie .jpg o tej samej nazwie
    wyprawy/           ← jeden wyjazd = plik .md (+ zdjęcia obok)
  data/strona.ts       ← statystyki, telefony, www, Instagram/Facebook
  components/          ← sekcje strony (Hero, About, Participants, Expeditions, Initiatives, Sponsoring, Faq, Contact, Footer, Nav)
  assets/              ← logo i zdjęcia sekcji (hero, o nas, sponsoring, kontakt)
  styles/global.css    ← kolory (zmienne CSS), fonty, przyciski
  pages/index.astro    ← kolejność sekcji na stronie (wersja /en/ używa tej samej strony)
  lib/jezyk.ts         ← rozpoznawanie języka (PL/EN) po adresie
  content.config.ts    ← jakie pola muszą mieć pliki uczestniczek i wypraw
public/                ← favicon (pliki kopiowane 1:1)
```

### Mapa: co na stronie → który plik

- Menu u góry → [src/components/Nav.astro](src/components/Nav.astro)
- Duże zdjęcie, hasło „Kobiece zespoły…” → [src/components/Hero.astro](src/components/Hero.astro)
- Różowy pasek z liczbami → [src/data/strona.ts](src/data/strona.ts) (`statystyki`). Liczba uczestniczek jest wpisana w `liczbaUczestniczek` (ustaw `null`, żeby liczyła się sama z plików).
- „Kim jesteśmy” / „Co nas motywuje” → [src/components/About.astro](src/components/About.astro)
- Karty uczestniczek → `src/content/uczestniczki/*.md`
- Trzy filary (szkolenia, wyjazdy, integracja) → [src/components/Expeditions.astro](src/components/Expeditions.astro) (tablica `filary`)
- Karty wyjazdów → `src/content/wyprawy/*.md`
- „Inicjatywy” (otwarta grupa, prelekcje, meeting wspinaczkowy) → [src/components/Initiatives.astro](src/components/Initiatives.astro); link do grupy na Facebooku: `grupaFacebook` w [src/data/strona.ts](src/data/strona.ts) (pusty = brak przycisku „Dołącz do grupy”)
- „Zostań sponsorem” → [src/components/Sponsoring.astro](src/components/Sponsoring.astro)
- Kontakt, telefony, social media → [src/data/strona.ts](src/data/strona.ts) + [src/components/Contact.astro](src/components/Contact.astro)
- Stopka → [src/components/Footer.astro](src/components/Footer.astro)
- Kolory, fonty → [src/styles/global.css](src/styles/global.css)
- Tytuł strony i opis dla Google / podglądu linku → [src/layouts/Layout.astro](src/layouts/Layout.astro)

## Wersja angielska

Strona ma dwie wersje: polską (`/`) i angielską (`/en/`). Przełącznik PL | EN jest w menu u góry.
- Teksty sekcji (nagłówki, przyciski, opisy) są w komponentach w obiekcie `t = { pl: {...}, en: {...} }` — zmieniając tekst polski, popraw też angielski obok.
- Angielskie opisy uczestniczek i wyjazdów: `src/content/en/uczestniczki/` i `src/content/en/wyprawy/` — plik o **tej samej nazwie** co polski, tylko z przetłumaczonymi tekstami (zdjęcia, kolejność, rok itp. biorą się z polskiego pliku). Brak pliku albo pola = na angielskiej stronie pokaże się tekst polski.
- Statystyki po angielsku: pole `opisEn` w [src/data/strona.ts](src/data/strona.ts).
- Przy dodawaniu uczestniczki lub wyjazdu **zawsze** dodaj też plik angielski (przetłumacz sam) i powiedz o tym osobie.
- Teksty angielskie: cudzysłowy “…”, apostrof ’.

## Typowe zadania

### Dodanie uczestniczki
1. Zdjęcie zapisz jako `src/content/uczestniczki/imie-nazwisko.jpg` (bez polskich znaków i spacji w nazwie, pionowe, proporcje ok. 4:5, min. 640 px szerokości).
2. Skopiuj istniejący plik `.md` jako wzór, zmień wszystkie pola, ustaw `kolejnosc`.
3. Opis (bio) to tekst pod drugim `---`.
4. Liczba w różowym pasku i nagłówek „N kobiet, jeden cel” biorą się z `liczbaUczestniczek` w [src/data/strona.ts](src/data/strona.ts) — zapytaj, czy ją zwiększyć (albo ustaw `null`, żeby liczyła się sama).

Gdy osoba poda tylko część danych, dopytaj o brakujące pola: imię i nazwisko, rola/zawód, cytat, wyróżniona droga, 3 przejścia, opis, zdjęcie.

### Ukrycie / usunięcie uczestniczki
Ukrycie tymczasowe: dodaj `ukryta: true` w pliku. Usunięcie: usuń `.md` i `.jpg` (zapytaj o zgodę).

### Zmiana kolejności
Pole `kolejnosc` w plikach `.md` (mniejsza liczba = wcześniej).

### Nowy wyjazd / zmiana statusu wyjazdu
Pliki w `src/content/wyprawy/`. `status`: `zrealizowana` | `najblizsza` (ciemna, wyróżniona karta) | `planowana`. `etykieta` to tekst w różowej „pigułce” nad tytułem. Pola opcjonalne: `drogi` (pigułki z nazwami dróg), `kierunki` (lista miejsce/kraj), `zdjecia` (na karcie widać tylko pierwsze zdjęcie i tytuł; po kliknięciu karty otwiera się okno z galerią — strzałki, licznik, powiększanie zdjęcia — oraz pełnym opisem i drogami). Żeby dodać zdjęcie do wyjazdu, skopiuj plik do `src/content/wyprawy/` i dopisz go do listy `zdjecia` z opisem. Wyjazd bez zdjęć (np. planowany) ma na karcie różowe tło z zarysem gór i nazwą miesiąca wziętą z `etykieta` (bez roku); gdy dodasz zdjęcia, pokażą się zamiast niego. `etykieta` to sam miesiąc i rok, np. „Maj 2027” (bez „Szkolenie”), a nazwy kursów piszemy bez miejscowości.
Pole `rok` (np. `rok: 2026`) przypisuje wyjazd do zakładki z tym rokiem nad kartami; zakładki lat tworzą się same. Od lewej stoją lata z odbytymi wyjazdami (od najnowszego), a po prawej lata z planami — ich zakładki mają przerywaną różową ramkę. Rok jest „planowany”, gdy jest na liście `lataPlanowane` w [src/data/strona.ts](src/data/strona.ts) (taka zakładka pokazuje się od razu, a dopóki nie ma w niej wyjazdów, widać napis „Plany na … są w przygotowaniu”) albo gdy nie ma w nim żadnego wyjazdu ze statusem `zrealizowana`. Gdy rok się odbędzie, usuń go z `lataPlanowane`. Wyjazdy bez roku trafiają do zakładki „W planach”. W zakładce karty stoją w rzędzie przewijanym w bok strzałkami po bokach (3 widoczne na komputerze), kolejność w rzędzie ustala `kolejnosc` — chronologicznie, od najwcześniejszego miesiąca po lewej (mniejsza liczba = bardziej na lewo).
Zdjęcia z telefonu przed dodaniem zmniejsz do ok. 1800 px dłuższego boku i usuń z nich dane EXIF (lokalizację GPS).

### Zdjęcia
- Wrzucone zdjęcia wkładaj do `src/`, nie do `public/`. Astro samo je zmniejszy i zamieni na WebP.
- Nazwy plików: małe litery, bez polskich znaków i spacji (`kasia-nowak.jpg`).
- Jeśli osoba wkleja zdjęcie z innego miejsca na dysku, skopiuj je do właściwego folderu (`cp`) i nadaj poprawną nazwę.
- Zawsze uzupełniaj opis alternatywny (`opisZdjecia` / `alt`): krótki, konkretny opis tego, co widać.

## Zasady techniczne

- Polecenia: `npm install`, `npm run dev` (podgląd), `npm run build` (sprawdzenie, czy wszystko działa). Przed każdym commitem uruchom `npm run build`. Jeśli się nie udaje, napraw albo wyjaśnij problem prostymi słowami i **nie zapisuj** zepsutej wersji.
- Serwer podglądu uruchamiaj w tle: `npx astro dev --background` (zatrzymanie: `npx astro dev stop`, logi: `npx astro dev logs`).
- Style piszemy w blokach `<style>` w komponentach (są lokalne dla komponentu). Wspólne rzeczy w `global.css`. Tekst z plików `.md` stylujemy przez `:global(p)`.
- Kolory zawsze przez zmienne (`var(--pink)` itd.), nie wpisuj kodów hex w komponentach.
- Bez nowych zależności npm i frameworków (React, Tailwind itp.) bez zgody właściciela repozytorium. Strona ma zostać prosta.
- Treści po polsku, z poprawnymi znakami i typografią: cudzysłowy „…”, półpauza/pauza „—”, twarda spacja w liczbach (`1 000 000`).
- Strona musi działać na telefonie. Po zmianach w układzie sprawdź wąski ekran (każdy komponent ma reguły `@media`).
- Wiadomości commitów po polsku, krótko, w trybie „co zmieniono”, np. `Dodano uczestniczkę Kasię Nowak`, `Zmieniono termin wyjazdu do Chin`.

## Gdy coś nie działa

- `git push` kończy się błędem `the remote end hung up unexpectedly` (zdarza się przy większych zdjęciach): ponów z większym buforem, np. `git -c http.postBuffer=157286400 push origin praca`.
- `git push` zgłasza brak uprawnień (403 / permission denied): osoba nie jest zalogowana (`gh auth status`) albo nie przyjęła zaproszenia do repozytorium. Wyjaśnij, co zrobić.
- Deploy na Vercelu się nie udał: strona na serwerze testowym zostaje w poprzedniej wersji. Sprawdź, czy `npm run build` przechodzi lokalnie. Logi Vercela widzi tylko właściciel projektu (Michał), więc przy niejasnym błędzie zaproponuj, żeby się z nim skontaktować.

## Czego nie zmieniać bez pytania

- `vercel.json`, `astro.config.mjs`, `package.json`, `.claude/`. Zmiany w nich wpływają na publikację i działanie całego projektu.
- Danych kontaktowych (telefony) — zmieniaj tylko na wyraźną prośbę.

## Dokumentacja

- Astro: https://docs.astro.build (kolekcje treści: /en/guides/content-collections/, obrazy: /en/guides/images/)
- Vercel: https://vercel.com/docs
