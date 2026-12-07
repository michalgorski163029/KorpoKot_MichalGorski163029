# KorpoKot
Humorystyczny system HR dla fikcyjnej kociej korporacji. Dodawanie, edycja, przeglądanie i zwalnianie kotów.

## Frameworki

| Framework | Wersja | Kategoria | Zastosowanie |
|---|---|---|---|
| Next.js | 16.5.1 | A | App Router, Route Handlers, API REST i strony dynamiczne |
| Bootstrap | 5.3.9 | B | Responsywna siatka, karty, formularze, przyciski i alerty |
| Playwright | 1.65.2 | C | Automatyczne testy end-to-end i API |

Dodatkowe technologie:
- Node.js 24.23.0
- JavaScript
- SQLite (node:sqlite) – trwałe przechowywanie danych.

## Instalacja
Node.js >=22.13 (zalecany 22 LTS lub 24 LTS), npm, Git.
`npm install`, następnie `npm run dev`. Otwórz http://localhost:3000.
Opcjonalnie skopiuj `.env.example` do `.env.local`; DB_PATH wskazuje plik bazy.
Produkcja: `npm run build`, `npm start`.

## API
| Metoda | Adres | Wynik |
|---|---|---|
| GET | /api/koty | 200 lista |
| POST | /api/koty | 201 nowy kot |
| GET | /api/koty/1 | 200 szczegóły lub 404 |
| PUT | /api/koty/1 | 200 edycja lub 404 |
| DELETE | /api/koty/1 | 204 lub 404 |

POST /api/koty, Content-Type: application/json:
```json
{"name":"Mruczek","position":"CEO","department":"Zarząd","status":"Śpi"}
```
Przykładowa odpowiedź 201:
```json
{"id":1,"name":"Mruczek","position":"CEO","department":"Zarząd","status":"Śpi"}
```
Błędne dane: 400 z polem error. PUT wymaga wszystkich czterech pól.

## Strony
/ – lista, wyszukiwanie i statystyki; /koty/nowy – formularz; /koty/[id] – profil, edycja i usuwanie.

## Testy

Instalacja przeglądarki testowej:

    npx playwright install chromium

Uruchomienie testów:

    npx playwright test

Scenariusze testowe:
1. Wyświetlanie listy pracowników.
2. Dodawanie kota.
3. Edycja kota.
4. Usuwanie kota.
5. Odrzucenie błędnych danych (scenariusz negatywny).

Testy wykorzystują oddzielną bazę testową.

Wynik testów z dnia 07.12.2026:
5/5 testów zakończonych sukcesem (6,1 sekundy).

## Bezpieczeństwo

Zastosowane zabezpieczenia:
- Walidacja danych po stronie klienta i serwera.
- Parametryzowane zapytania SQL.
- Konfiguracja za pomocą zmiennych środowiskowych.
- Wykluczenie lokalnych plików środowiskowych i bazy danych z repozytorium.

Audyt zależności wykonano 07.12.2026 poleceniem:

    npm audit

Wynik: found 0 vulnerabilities.

Audyt nie wykazał znanych podatności w zainstalowanych zależnościach.

Aplikacja ma charakter demonstracyjny i nie posiada
mechanizmu uwierzytelniania użytkowników.

## Zrzuty ekranu

### Panel główny
![Panel główny](screenshots/dashboard.png)

### Profil pracownika
![Profil pracownika](screenshots/profil.png)

### Widok mobilny
![Widok mobilny](screenshots/mobile.png)
