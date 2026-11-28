---
name: deploy-test
description: Publikuje zapisane zmiany na serwerze testowym (Vercel) — scala gałąź "praca" do "main". Użyj, gdy ktoś mówi "deploy na test", "wrzuć na serwer testowy", "opublikuj", "pokaż to innym".
---

# Deploy na serwer testowy (Vercel)

Serwer testowy pokazuje zawartość gałęzi `main`. Vercel publikuje ją automatycznie po każdym pushu, zwykle w 1–2 minuty.

## Kroki

1. `git status`. Jeśli są niezapisane zmiany, zapytaj, czy je najpierw zapisać, i wykonaj kroki ze skilla `/zapisz`. Bez zgody nie publikuj niezapisanych zmian.
2. Upewnij się, że jesteś na `praca`, a `npm run build` przechodzi bez błędów.
3. Pobierz najnowszy stan: `git fetch origin`.
4. Przenieś zmiany na `main`:
   ```
   git checkout main
   git pull --ff-only origin main
   git merge --ff-only praca
   ```
   Jeśli `--ff-only` się nie udaje (ktoś zmienił `main` bezpośrednio), zrób zwykłe `git merge praca -m "Deploy na serwer testowy"`. Przy konflikcie: `git merge --abort`, wróć na `praca` i wyjaśnij sytuację. Nic nie nadpisuj siłą.
5. `git push origin main`, potem wróć: `git checkout praca`.
6. Poczekaj na Vercel i sprawdź wynik: `bash scripts/status-deployu.sh` (czeka do ok. 4 minut i wypisuje wynik albo błąd).
7. Podsumuj:
   - sukces: podaj adres serwera testowego (z README, sekcja „Adresy”) i krótko, co się zmieniło;
   - błąd: wyjaśnij prostymi słowami. Jeśli skrypt podał link do logów, przekaż go. Strona na serwerze testowym zostaje wtedy w poprzedniej, działającej wersji.
