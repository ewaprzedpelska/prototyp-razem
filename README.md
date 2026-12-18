# Razem, klikalny prototyp

Mobilny prototyp aplikacji „Razem” (wspólna opieka nad dzieckiem w dwóch domach). Pokazuje 6 etapów Customer Journey: zmiana terminu, potwierdzenie odbioru, zadanie, filtr tonu, wspólne zdjęcia i podział wydatku.

Stack: Vite, React, TypeScript, jeden plik `src/styles.css`. Bez innych zależności i bez routera.

## Uruchomienie

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

Gotowe pliki trafiają do `dist/`. Ścieżki są względne, więc folder można wrzucić pod dowolny adres.

## Osadzanie przez iframe

- `?embed=1`: sam telefon na przezroczystym tle, bez listy etapów.
- `?guide=0`: ukrywa pigułkę „Etap 1 z 6 · Dalej →”.

```html
<iframe
  src="https://twoja-domena.pl/razem/?embed=1"
  title="Prototyp aplikacji Razem"
  width="390"
  height="844"
  style="border: 0; border-radius: 48px; background: transparent"
  allowtransparency="true"
  loading="lazy"
></iframe>
```

Przy szerokości iframe poniżej 600 px aplikacja wypełnia całe okno, bez ramki telefonu.

## Wstawienie komponentu do landing page'a (React)

1. Skopiuj do projektu: `src/Prototype.tsx`, `src/content.ts`, `src/ui.tsx`, `src/styles.css` i folder `src/screens/`.
2. Użyj komponentu:

```tsx
import Prototype from './razem/Prototype';

<Prototype embed guide={false} />;
```

Propsy: `embed` (sam telefon), `guide` (pigułka z etapami), `initialScreen` (np. `'kids'`). Bez propsów komponent czyta parametry `?embed=1` i `?guide=0` z adresu.

Komponent sam doładowuje font Hanken Grotesk z Google Fonts. Wszystkie klasy CSS mają prefiks `rz-`, więc nie gryzą się ze stylami strony. Cały tekst jest w `src/content.ts`.

## Prototyp „ścieżka Idy” (wersja z 18.12)

Najnowsza wersja prototypu to jeden plik: `sciezka-idy/index.html` (HTML, CSS i JS, bez instalowania czegokolwiek). Otwórz go dwuklikiem w przeglądarce.

- Przełącznik „Ścieżka Idy / Swobodnie” nad tytułem.
- `?krok=N` otwiera ścieżkę od danego kroku, `?tryb=swobodny` od razu włącza tryb swobodny.
- Propozycje ekranów z rund 1 i 2 są w `propozycje/`, szkice i inspiracje w `references/`.

### Osadzanie na landing page

`sciezka-idy/embed.html` to ta sama aplikacja bez panelu po lewej: sam telefon, przełącznik „Ścieżka Idy / Swobodnie”, przycisk „Zacznij od nowa” i jednozdaniowa podpowiedź. Parametry: `?tryb=swobodny` (start w trybie swobodnym), `?hint=0` (bez podpowiedzi). Zalecany iframe: szerokość 100% (max 400 px), wysokość 840 px.
