---
name: podglad
description: Uruchamia lokalny podgląd strony PAKa w przeglądarce. Użyj, gdy ktoś chce zobaczyć stronę albo swoje zmiany ("pokaż podgląd", "uruchom stronę", "jak to wygląda").
---

# Podgląd strony

1. Jeśli nie ma folderu `node_modules`, uruchom `npm install` (pierwsze uruchomienie, trwa ok. minuty — uprzedź o tym).
2. Sprawdź, czy podgląd już działa: `npx astro dev status`. Jeśli działa, pomiń krok 3.
3. Uruchom serwer w tle: `npx astro dev --background`.
4. Otwórz stronę w przeglądarce: `open http://localhost:4321` (macOS) albo `start http://localhost:4321` (Windows).
5. Powiedz krótko:
   - podgląd działa pod adresem **http://localhost:4321**,
   - zmiany w plikach pojawiają się w przeglądarce same, po zapisaniu (czasem trzeba odświeżyć stronę),
   - podgląd widzisz tylko Ty, na swoim komputerze. Żeby pokazać stronę innym, trzeba zrobić deploy na serwer testowy (`/deploy-test`).

Jeśli start się nie udaje, sprawdź `npx astro dev logs` i wyjaśnij problem prostymi słowami. Podgląd zatrzymasz poleceniem `npx astro dev stop`.
