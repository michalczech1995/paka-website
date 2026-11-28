# PAKa — strona Polskiego Alpinizmu Kobiecego

Kod strony grupy **PAKa — Polski Alpinizm Kobiecy**. Stronę zmieniasz, rozmawiając z **Claude Code** w Visual Studio Code: piszesz po polsku, co chcesz zmienić, a Claude robi to za Ciebie, pokazuje podgląd, zapisuje wersję i publikuje ją na serwerze testowym.

## Adresy

| Co | Adres |
|---|---|
| Serwer testowy (Vercel) | **https://paka-website.vercel.app** |
| Repozytorium (GitHub) | **https://github.com/michalczech1995/paka-website** |
| Podgląd na Twoim komputerze | http://localhost:4321 (działa tylko po uruchomieniu podglądu) |

---

## Przygotowanie komputera (jednorazowo, ok. 20 minut)

Potrzebujesz:

- **konta na GitHubie** (darmowe) i zaproszenia do repozytorium. Zaproszenie przyjdzie mailem, trzeba je zaakceptować;
- **konta Claude** z planem Pro lub Max (claude.ai) — do Claude Code.

### 1. Zainstaluj programy

1. **Visual Studio Code**: https://code.visualstudio.com
2. **Node.js** w wersji **LTS** (22 lub nowszej): https://nodejs.org. Strona jest na nim budowana.
3. **Git**:
   - macOS: otwórz aplikację *Terminal*, wpisz `git --version` i zatwierdź Enterem. Jeśli Git nie jest zainstalowany, system sam zaproponuje instalację.
   - Windows: https://git-scm.com (wszystkie opcje domyślne).
4. **GitHub CLI** (`gh`): https://cli.github.com. Dzięki niemu Claude może wysyłać zmiany na GitHub i sprawdzać, czy publikacja się udała.

### 2. Zaloguj się do GitHuba z komputera

Otwórz *Terminal* (macOS) lub *PowerShell* (Windows), wpisz:

```
gh auth login
```

i odpowiadaj tak: **GitHub.com** → **HTTPS** → **Yes** (authenticate Git) → **Login with a web browser**. Skopiuj kod, który się pojawi, i wklej go na stronie, która otworzy się w przeglądarce.

### 3. Pobierz projekt

1. Otwórz VS Code.
2. Naciśnij `Cmd+Shift+P` (macOS) lub `Ctrl+Shift+P` (Windows), wpisz **Git: Clone** i wybierz tę opcję.
3. Wklej adres repozytorium (z tabeli „Adresy” powyżej).
4. Wybierz folder, w którym ma się zapisać projekt (np. *Dokumenty*), a potem kliknij **Open**.
5. VS Code zapyta, czy ufasz autorom folderu. Kliknij **Yes, I trust the authors**.

### 4. Zainstaluj Claude Code

1. VS Code pokaże w prawym dolnym rogu propozycję zainstalowania polecanych rozszerzeń. Kliknij **Install**. Zainstaluje się **Claude Code** i **Astro**.
   Jeśli propozycja się nie pojawi: kliknij ikonę kwadracików po lewej (*Extensions*), wyszukaj **Claude Code** i zainstaluj.
2. Kliknij ikonę Claude w prawym górnym rogu edytora (albo na pasku po lewej) i zaloguj się kontem Claude.

### 5. Pierwsza rozmowa

Napisz do Claude:

> Przygotuj projekt do pracy i pokaż mi podgląd strony.

Claude zainstaluje potrzebne pliki, przełączy się na gałąź roboczą i otworzy stronę w przeglądarce. Gotowe!

---

## Codzienna praca

### Jak to działa

```
 Ty piszesz do Claude      →   zmiana na Twoim komputerze   →   „zapisz”   →   „deploy na test”
 „zmień opis Gosi…”            podgląd: localhost:4321          GitHub          serwer testowy (Vercel)
```

1. **Prosisz o zmianę** — zwykłymi słowami.
2. **Oglądasz podgląd** na swoim komputerze. Widzisz go tylko Ty.
3. **Zapisujesz wersję** — zmiany trafiają na GitHub. Są bezpieczne, ale jeszcze niewidoczne dla innych.
4. **Robisz deploy na test** — po 1–2 minutach zmiany są widoczne pod adresem serwera testowego i możesz wysłać link innym.

### Trzy polecenia, które warto znać

Możesz je wpisać dokładnie tak (z ukośnikiem) albo po prostu poprosić swoimi słowami:

| Polecenie | Albo napisz… | Co się dzieje |
|---|---|---|
| `/podglad` | „pokaż podgląd” | strona otwiera się w przeglądarce na Twoim komputerze |
| `/zapisz` | „zapisz zmiany” | Claude sprawdza, czy wszystko działa, i zapisuje wersję na GitHubie |
| `/deploy-test` | „wrzuć na serwer testowy” | zapisane zmiany pojawiają się na serwerze testowym |

### Przykładowe prośby

- „Zmień cytat Ani Filimowskiej na: …”
- „Dodaj nową uczestniczkę: Kasia Nowak, fizjoterapeutka. Zdjęcie jest na pulpicie, plik kasia.jpg. Cytat: … Najlepsze przejścia: …”
- „Ukryj na razie kartę Idy, ale jej nie usuwaj.”
- „Przesuń Kingę na początek listy uczestniczek.”
- „Wyjazd do Chin już się odbył — oznacz go jako zrealizowany i dodaj te 4 zdjęcia: …”
- „Dodaj nowy planowany kierunek: Patagonia, Argentyna.”
- „Zmień numer telefonu Kingi na …”
- „Zmień kolor różowy na trochę ciemniejszy.”
- „Pokaż, jak strona wygląda na telefonie.”
- „Cofnij ostatnią zmianę.”
- „Co zmieniłam od wczoraj?”

### Dobre nawyki

- **Jedna sprawa = jedna prośba.** Łatwiej sprawdzić i w razie czego cofnąć.
- **Zapisuj często.** Po każdej udanej zmianie napisz „zapisz”.
- **Sprawdzaj podgląd przed deployem.**
- **Claude pyta o zgodę** przed wykonaniem niektórych czynności (np. wysłaniem zmian na GitHub). Przeczytaj, czego dotyczy pytanie. Przy zwykłych czynnościach z tej instrukcji (podgląd, zapisywanie, deploy) możesz śmiało zatwierdzać.
- **Coś poszło nie tak?** Napisz po prostu „coś jest nie tak, strona wygląda dziwnie” albo „cofnij to”. Każda zapisana wersja jest przechowywana na GitHubie, więc zawsze można wrócić do poprzedniej.

### Zdjęcia

- Najlepiej **JPG**, min. 640 px szerokości. Zdjęcia uczestniczek **pionowe** (proporcje ok. 4:5).
- Nie musisz ich zmniejszać — strona sama je optymalizuje.
- Podaj Claude, gdzie leży plik (np. „na pulpicie, plik kasia.jpg”) albo przeciągnij go do okna VS Code. Claude sam umieści go w odpowiednim miejscu i nada poprawną nazwę.

---

## Gdzie co jest (dla ciekawych)

Nie musisz tego znać — Claude wie, gdzie szukać. Treść możesz jednak edytować także ręcznie:

| Co na stronie | Plik |
|---|---|
| Uczestniczki (jedna osoba = plik `.md` + zdjęcie) | `src/content/uczestniczki/` |
| Wyjazdy | `src/content/wyprawy/` |
| Liczby w różowym pasku, telefony, Instagram, Facebook | `src/data/strona.ts` |
| Teksty sekcji (hasło, O nas, Sponsoring…) | `src/components/` |
| Kolory i fonty | `src/styles/global.css` |

---

## Dla developera

**Stack:** [Astro 7](https://docs.astro.build) (statyczny output), czysty CSS (scoped w komponentach + `global.css`), kolekcje treści z walidacją schematu (`src/content.config.ts`), optymalizacja obrazów przez `astro:assets` (WebP). Bez frameworka JS, zero JS po stronie klienta.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # build do dist/ (waliduje też frontmatter treści)
npm run preview   # podgląd zbudowanej wersji
```

**Gałęzie i deploy (Vercel Git Integration):**

- `praca` — gałąź robocza, wyłączona z deployów (`vercel.json` → `git.deploymentEnabled`).
- `main` — produkcja projektu na Vercel = serwer testowy. Push na `main` → automatyczny deploy.
- Inne gałęzie dostają standardowe preview deploymenty Vercela.
- `scripts/status-deployu.sh` czeka na status Vercela dla commita (przez `gh api`).

**Instrukcje dla Claude:** [CLAUDE.md](CLAUDE.md) oraz skille w [.claude/skills/](.claude/skills/) (`podglad`, `zapisz`, `deploy-test`).

**Do zrobienia:**

- adres strony PAKi na Facebooku (`src/data/strona.ts` → `social.facebook.url`),
- docelowa domena produkcyjna (`paka.pza.org.pl`) i ewentualnie osobne środowisko testowe.
