# Oppgave 3: Skill eller MCP?

**Mål:** Forstå når du trenger en skill, når du trenger en MCP-server, og hvorfor de ofte brukes sammen.

Teamet bak julekalenderen vil sjekke hver dag at appen ser riktig ut: 24 luker, og riktige luker åpne. Det betyr to ting:

- En fast fremgangsmåte som alle bruker likt → det er en skill.
- Et verktøy som kan åpne appen og ta skjermbilde → det er en MCP-server.

Sjekk at appen fra oppgave 2 kjører (`npm run dev` i `julekalender/`), og start verktøyet i **repo-mappen**.

## 3a – Bruk skillen

Skillen ligger allerede i repoet: `.claude/skills/sjekk-julekalender/SKILL.md`. Den ber agenten åpne appen i nettleseren, telle at det er 24 luker, sjekke at luke 1 er åpen og resten lukket, ta et skjermbilde og rapportere hva som stemmer og hva som avviker. Åpne den og se hvordan den er bygget opp.

Bruk skillen:

- **Claude Code:** skriv `/sjekk-julekalender`
- **OpenCode:** skriv `@sjekk-julekalender`

Se at agenten først laster skillen, og så bruker Playwright-verktøyene for å følge oppskriften.

## 3b – Skru av Playwright

- **Claude Code:** skriv `/mcp`, velg `playwright` og velg **Disable**.
- **OpenCode:** legg til `"enabled": false` på `playwright` i `opencode.json`.

Start verktøyet på nytt, og kjør skillen igjen. Hva skjer nå?

> Når du er ferdig, skrur du Playwright på igjen på samme måte (**Enable** i `/mcp`, eller fjern `"enabled": false`).

## 3c – Hva gjorde hva?

Uten Playwright hadde agenten fortsatt oppskriften, men ingen nettleser. Den prøver kanskje å hente siden på en annen måte, for eksempel med `curl`. Men appen er bygget med React, så HTML-en den får er nesten tom, og den kan ikke telle lukene.

- **Skillen** sa _hva_ som skulle sjekkes og _hvordan_ svaret skulle se ut.
- **Playwright-serveren** ga agenten verktøyene som trengtes for å gjøre det: åpne siden, lese den og ta skjermbilde.

En skill alene kan ikke åpne en nettleser, og uten skillen må du forklare hva som skal sjekkes hver gang.

## Når bruker du hva?

|                  | Skill                                        | MCP-server                                     |
| ---------------- | -------------------------------------------- | ---------------------------------------------- |
| Gir agenten      | En oppskrift: _hva_ og _hvordan_             | Verktøy: evnen til å _gjøre_ noe               |
| Bruk den når     | Noe gjøres ofte, og skal gjøres likt av alle | Agenten trenger tilgang til noe den ikke har   |
| I julekalenderen | Den daglige sjekken av lukene                | Playwright, for å åpne appen og ta skjermbilde |
