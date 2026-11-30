# Oppgave 1: Koble til en lokal MCP-server

**Mål:** Lær hvordan du kobler en MCP-server til AI-agenten din, bruker serverens verktøy med AI, og utfører de samme handlingene selv – uten AI.

I denne oppgaven skal du koble til Playwright MCP, en server som lar AI-agenten styre en nettleser. Du skal først la agenten utføre en oppgave for deg, og deretter gjøre det samme selv ved hjelp av MCP Inspector.

En lokal MCP-server er et program som kjører på din egen maskin, og som tilbyr verktøy andre programmer kan bruke. Når du kobler en MCP-server til AI-agenten din, trenger du ikke starte serveren manuelt. Klienten (Claude Code eller OpenCode) starter den for deg når den trenger den.

Klienten og MCP-serveren kommuniserer via stdio (standard input og output). Det betyr at de sender meldinger til hverandre gjennom programmet som kjører på maskinen din.

Serveren startes av klienten og kjører så lenge klienten trenger den. Når klienten avsluttes, avsluttes normalt også serveren.

## 1a – Koble til mcp serveren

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

## 1b – La AI agenten bruke serveren

Nå skal du bruke MCP-serveren til å la AI-agenten styre en nettleser. Vi bruker [TodoMVC](https://demo.playwright.dev/todomvc), en enkel app for å holde oversikt over gjøremål.

Start Claude Code eller OpenCode, og gi agenten følgende oppgave:

```
Bruk Playwright til å åpne https://demo.playwright.dev/todomvc, legg til tre gjøremål for julen, og marker ett av dem som ferdig. Ta et skjermbilde til slutt.
```

Se hva som skjer. Et nettleservindu åpnes, og agenten utfører oppgaven ved å bruke verktøyene fra Playwright MCP-serveren.

**Se hva agenten så.** Playwright lagrer lagrer informasjon om nettleserens tilstand og logger i mappen `.playwright-mcp/` i repoet:

- **`page-….yml`:**inneholder en tekstlig representasjon av nettsiden. Du kan se hvordan siden endrer seg etter hvert som agenten legger til og fullfører gjøremål.
- **`console-….log`:** inneholder meldinger fra nettleserens konsoll. Dette kan blant annet hjelpe agenten med å oppdage JavaScript-feil når den tester en app.

inneholder meldinger fra nettleserens konsoll. Dette kan blant annet hjelpe agenten med å oppdage JavaScript-feil når den tester en app.

## 1c – Bruk MCP-serveren selv med Inspector

Til nå har AI-agenten valgt verktøy og utført handlingene for deg. Nå skal du gjøre det samme selv – uten AI.

MCP Inspector er et verktøy som lar deg koble deg direkte til en MCP-server, se hvilke verktøy serveren tilbyr, og kjøre dem manuelt.

Åpne en ny terminal og kjør:

```bash
npx @modelcontextprotocol/inspector npx @playwright/mcp@latest --isolated
```

`--isolated` gir Inspector-kopien en helt ny nettleser som glemmer alt når den stopper. Uten den gjenbruker Playwright den samme nettleserprofilen hver gang, med gjøremål, cookies og innlogginger fra 1b.

**Utforsk Verktøyene:**

1. Slå på tilkoblingen til serveren i Inspector
2. Åpne Tools for å se hvilke verktøy serveren tilbyr
3. Velg `browser_navigate`, skriv `https://demo.playwright.dev/todomvc` i `url`-feltet og kjør verktøyet. Nå styrer _du_ nettleseren, ikke agenten
4. Se på svaret. Det inneholder ikke selve siden, bare en lenke til en snapshot-fil i `.playwright-mcp/`, akkurat som filene du så i 1b
5. Velg `browser_snapshot` og kjør den uten å fylle inn noe. Nå får du tekstversjonen av siden rett i svaret. Finn tekstfeltet: let etter `textbox "What needs to be done?"` og noter `ref`-verdien (for eksempel `e8`)
6. Velg `browser_type`. Skriv `ref`-verdien fra steg 5 i `target`-feltet, bare selve verdien (for eksempel `e8`, ikke `ref=e8`). Skriv et gjøremål i `text`, f.eks: `Pakke inn gaver`, slå på `submit` (det trykker Enter) og kjør verktøyet. Gjøremålet dukker opp i nettleseren

### Hva har du egentlig gjort?

Du har nå koblet til en MCP-server, brukt den via AI-agenten og utført verktøykallene selv med MCP Inspector.
MCP-serveren trenger ikke å vite om det er en AI-modell eller et menneske som bruker den. Den tilbyr verktøy, og klienten bestemmer hvilke verktøy som skal brukes og med hvilke argumenter.

Det er dette som er kjernen i MCP: En standardisert måte å gjøre verktøy tilgjengelige for ulike klienter. AI-agenten kan bruke verktøyene, men du kan også koble til andre klienter og bruke de samme verktøyene uten AI.

```
1b:  Du → modellen → Claude Code/OpenCode (klient) → Playwright (server)
1c:  Du            → Inspector (klient)            → Playwright (server)
```
