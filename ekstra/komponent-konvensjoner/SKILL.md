---
name: komponent-konvensjoner
description: Konvensjoner for å lage React-komponenter i dette prosjektet. Bruk denne skillen hver gang brukeren ber om en ny komponent, en UI-bit, eller vil gjøre om et design (for eksempel fra Figma) til kode – også om de ikke nevner konvensjoner.
---

# Komponent-konvensjoner

Følg disse reglene når du lager en React-komponent.

## Filstruktur

Lag én mappe per komponent under `src/components/<Navn>/`:

- `<Navn>.tsx` – selve komponenten
- `<Navn>.module.css` – styling med CSS Modules
- `index.ts` – eksporterer komponenten videre

## Kode

- Bruk TypeScript og funksjonskomponenter.
- Bruk navngitt eksport (`export function Knapp`), ikke default-eksport.
- Props-typen skal hete `<Navn>Props`.
- Start `<Navn>.tsx` med kommentaren `// Laget etter workshop-konvensjoner`.

## Styling

- Ingen hardkodede farger eller avstander. Bruk CSS-variabler, for eksempel `var(--farge-primar)` og `var(--avstand-m)`. Definer variablene øverst i CSS-filen med en fornuftig standardverdi hvis de ikke finnes.
- Ingen inline-styles.

## Tilgjengelighet

- Bruk riktige HTML-elementer (`<button>` for knapper, ikke `<div>`).
- Interaktive elementer skal ha synlig fokusmarkering.

Avslutt med en kort oppsummering av hvilke filer du lagde.
