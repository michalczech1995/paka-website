---
name: zapisz
description: Zapisuje bieżące zmiany jako nową wersję i wysyła je na GitHub (gałąź robocza "praca"). Użyj, gdy ktoś mówi "zapisz", "wrzuć wersję", "zapisz zmiany na repo", "zrób commit".
---

# Zapisanie wersji (commit + push na gałąź `praca`)

Zapisana wersja jest bezpieczna na GitHubie, ale **nie** trafia jeszcze na serwer testowy. Do tego służy `/deploy-test`.

## Kroki

1. `git status` — jeśli nie ma żadnych zmian, powiedz, że wszystko jest już zapisane, i zakończ.
2. Upewnij się, że jesteś na gałęzi `praca` (`git branch --show-current`). Jeśli jesteś na innej:
   - na `main` z niezapisanymi zmianami: `git stash`, `git checkout praca`, `git stash pop`;
   - jeśli `praca` nie istnieje lokalnie: `git checkout -b praca origin/praca` (albo `git checkout -b praca`, jeśli na GitHubie też jej nie ma).
3. Uruchom `npm run build`. Jeśli są błędy, **nie zapisuj**. Napraw je (jeśli to oczywiste, np. brakujące pole w pliku uczestniczki) albo wyjaśnij prostymi słowami, co jest nie tak.
4. Przejrzyj zmiany (`git status`, `git diff --stat`) i ułóż krótką wiadomość po polsku, opisującą zmianę na stronie, np. „Dodano uczestniczkę Kasię Nowak”, „Poprawiono opis wyjazdu do Chin”.
5. `git add -A` i `git commit -m "<wiadomość>"`.
6. `git pull --rebase origin praca` (jeśli gałąź istnieje na GitHubie), potem `git push -u origin praca`.
   - Jeśli pull zgłosi konflikt, przerwij (`git rebase --abort`), nic nie nadpisuj i wyjaśnij, że ktoś inny zmienił te same miejsca. Zaproponuj wspólne rozwiązanie.
7. Podsumuj w 1–3 zdaniach, co zostało zapisane, i zapytaj, czy wrzucić to na serwer testowy (`/deploy-test`).
