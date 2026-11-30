# Oppgave 1: Koble til en lokal MCP-server

**Mål:** Legg til din første MCP-server selv, bruk den via agenten, og bruk den så selv med Inspector, uten AI.

En **lokal server** er et program som kjører på din maskin. Du forteller verktøyet ditt _hvilken kommando_ som starter serveren, så starter verktøyet den for deg i bakgrunnen:

```
Claude Code / OpenCode ──starter──▶ MCP-server ──gjør jobben──▶ for eksempel en nettleser
       (klient)                    (på DIN maskin)
                ◀──── snakker sammen via stdio ────▶
```

- Klienten (Claude Code eller OpenCode) og serveren sender meldinger til hverandre via **stdio** (standard input/output): tekst inn og ut av programmet.
- Serveren lever bare så lenge klienten kjører. Avslutter du Claude Code eller OpenCode, stopper serveren også.

Vi bruker **Playwright MCP**, en server fra Microsoft som lar agenten styre en nettleser: åpne sider, klikke, skrive i felt og ta skjermbilder. Den må være lokal fordi den styrer en nettleser på _din_ maskin. I hverdagen er den nyttig for å la agenten teste appen du lager på `localhost`.

## 1a – Legg til serveren

Stå i repo-mappen.

**Claude Code**:

```bash
claude mcp add playwright -- npx @playwright/mcp@latest
```

- `playwright` er navnet _du_ gir serveren.
- Alt etter `--` er kommandoen som starter serveren.

**OpenCode** – lag filen `opencode.json` i repo-mappen:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "playwright": {
      "type": "local",
      "command": ["npx", "@playwright/mcp@latest"]
    }
  }
}
```

**Sjekk at serveren er tilkoblet**:

- **Claude Code:** kjør `claude mcp list`, eller start `claude` og skriv `/mcp`.
- **OpenCode:** kjør `opencode mcp list`.

`playwright` skal stå som tilkoblet i listen.

## 1b – Bruk serveren

Vi bruker [TodoMVC](https://demo.playwright.dev/todomvc), en enkel gjøremålsliste som Playwright-teamet har laget for å vise fram verktøyet sitt.

Start verktøyet og skriv:

```
Bruk Playwright til å åpne https://demo.playwright.dev/todomvc, legg til tre gjøremål for julen, og marker ett av dem som ferdig. Ta et skjermbilde til slutt.
```

Et nettleservindu åpnes, og agenten skriver og klikker selv. Se på verktøykallene agenten gjør i terminalen. Legg merke til at navnene inneholder serverens navn (for eksempel `playwright` + `browser_navigate`).

**Se hva agenten så.** Playwright lagrer arbeidsfiler i mappen `.playwright-mcp/` i repoet:

- **`page-….yml`:** en tekstversjon av siden etter hvert steg agenten tok. Åpne dem i rekkefølge, så ser du listen vokse og at gjøremålet blir `[checked]`. Det er denne teksten modellen leser for å vite hvordan siden ser ut. Den ser ikke et bilde.
- **`console-….log`:** meldinger fra nettleserens konsoll, det samme du ser i DevTools. Når agenten tester din egen app, kan den finne JavaScript-feil her.

Legg merke til `ref`-ene (for eksempel `[ref=e8]` på tekstfeltet). Agenten bruker dem for å peke på akkurat det elementet den vil skrive i eller klikke på. Du trenger dem i 1c.

## 1c – Gjør det samme selv med Inspector

MCP Inspector lar deg teste en MCP-server direkte, **uten AI**. Den viser alle verktøyene serveren har, og lar deg kjøre dem selv.

Åpne en ny terminal og kjør:

```bash
npx @modelcontextprotocol/inspector npx @playwright/mcp@latest --isolated
```

Inspector åpnes i nettleseren. Hvis ikke, åpne lenken som skrives ut i terminalen. Inspector leser ikke oppsettet ditt fra 1a. Den starter sin egen kopi av serveren med kommandoen du ga den.

`--isolated` gir Inspector-kopien en helt ny nettleser som glemmer alt når den stopper. Uten den gjenbruker Playwright den samme nettleserprofilen hver gang, med gjøremål, cookies og innlogginger fra 1b.

1. Slå på bryteren ved serveren, så den kobler til.
2. Finn verktøylisten (**Tools**). Dette er nøyaktig den samme listen agenten leste i 1b.
3. Velg `browser_navigate`, skriv `https://demo.playwright.dev/todomvc` i `url`-feltet og kjør verktøyet. Nå styrer _du_ nettleseren, ikke agenten.
4. Se på svaret. Det inneholder ikke selve siden, bare en lenke til en snapshot-fil i `.playwright-mcp/`, akkurat som filene du så i 1b.
5. Velg `browser_snapshot` og kjør den uten å fylle inn noe. Nå får du tekstversjonen av siden rett i svaret. Finn tekstfeltet: let etter `textbox "What needs to be done?"` og noter `ref`-verdien (for eksempel `e8`).
6. Velg `browser_type`. Skriv `ref`-verdien fra steg 5 i `target`-feltet, bare selve verdien (for eksempel `e8`, ikke `ref=e8`). Skriv et gjøremål i `text`, f.eks: `Pakke inn gaver`, slå på `submit` (det trykker Enter) og kjør verktøyet. Gjøremålet dukker opp i nettleseren.

### Hva har du egentlig gjort?

- **1a:** Du ga klienten en _kommando_ som starter serveren.
- **1b:** Klienten hentet verktøylisten fra serveren, og modellen valgte verktøy og fylte inn feltene.
- **1c:** Du byttet ut klienten med Inspector, og gjorde selv jobben modellen gjorde.

```
1b:  Du → modellen → Claude Code/OpenCode (klient) → Playwright (server)
1c:  Du            → Inspector (klient)            → Playwright (server)
```

Serveren var den samme hele veien, og den vet ikke om det er en modell eller et menneske som spør. Det er det MCP handler om: alle klienter kan bruke alle servere.
