# Oppgave 3: Skill eller MCP?

**Mål:** Forstå forskjellen mellom en skill og en MCP-server, når du bruker dem, og hvordan de kan jobbe sammen.

Til nå har vi brukt MCP til å gi AI-agenten tilgang til verktøy. Men hvordan forteller vi agenten hvordan den skal bruke disse verktøyene for å løse en bestemt oppgave?

Teamet bak julekalenderen vil sjekke hver dag at appen ser riktig ut: 24 luker, og riktige luker åpne.

Før du starter:

- Start appen i en egen terminal: `npm run dev` i `julekalender/`. Åpne <http://localhost:5173> og se at kalenderen vises.
- Start verktøyet i **repo-mappen**, og sjekk at `playwright` står som tilkoblet (`/mcp` i Claude Code, `opencode mcp list` i OpenCode).

## 3a – Bruk skillen

Skillen ligger allerede i repoet: `.claude/skills/sjekk-julekalender/SKILL.md`. Den ber agenten åpne appen i nettleseren, telle at det er 24 luker, sjekke at luke 1 er åpen og resten lukket, ta et skjermbilde og rapportere hva som stemmer og hva som avviker. Åpne den og se hvordan den er bygget opp.

Bruk skillen:

- **Claude Code:** skriv `/sjekk-julekalender`
- **OpenCode:** skriv `@sjekk-julekalender`

Se at agenten først laster skillen, og så bruker Playwright-verktøyene for å følge oppskriften.

## 3b – Disable Playwright

- **Claude Code:** skriv `/mcp`, velg `playwright` og velg **Disable**.
- **OpenCode:** legg til `"enabled": false` på `playwright` i `opencode.json`.

Agenten prøver kanskje å finne en annen vei, for eksempel å kjøre Playwright via terminalen. Svar **No**. Vi vil se hva som skjer uten MCP-serveren.

Start verktøyet på nytt, og kjør skillen igjen. Hva skjer nå?

## 3c – Hva gjorde hva?

Skillen forsvant ikke da vi deaktiverte Playwright. Agenten hadde fortsatt instruksjonene, men manglet verktøyene den trengte for å utføre oppgaven.

En skill kan beskrive hvordan en oppgave skal løses, mens en MCP-server gir agenten verktøyene den trenger for å gjennomføre den.

- **Skillen** sa _hva_ som skulle sjekkes og _hvordan_ svaret skulle se ut.
- **Playwright-serveren** ga agenten verktøyene som trengtes for å gjøre det: åpne siden, lese den og ta skjermbilde.

En skill alene kan ikke åpne en nettleser, og uten skillen må du forklare hva som skal sjekkes hver gang.

## Når bruker du hva?

|                  | Skill                                        | MCP-server                                     |
| ---------------- | -------------------------------------------- | ---------------------------------------------- |
| Gir agenten      | En oppskrift: _hva_ og _hvordan_             | Verktøy: evnen til å _gjøre_ noe               |
| Bruk den når     | Noe gjøres ofte, og skal gjøres likt av alle | Agenten trenger tilgang til noe den ikke har   |
| I julekalenderen | Den daglige sjekken av lukene                | Playwright, for å åpne appen og ta skjermbilde |

## Ekstra: En skill uten verktøynavn

Skru Playwright på igjen. Åpne `.claude/skills/sjekk-julekalender/SKILL.md`, og endre første steg fra:

```
1. Åpne http://localhost:5173 med Playwright.
```

til:

```
1. Åpne http://localhost:5173.
```

Kjør skillen igjen. Hvilket verktøy valgte agenten nå?

Skillen sier bare _hva_ som skal gjøres, så agenten må selv velge verktøy fra listen den har, akkurat som i oppgave 1b. En skill som ikke er bundet til ett bestemt verktøy, fungerer også om teamet senere bytter til en annen MCP-server.
