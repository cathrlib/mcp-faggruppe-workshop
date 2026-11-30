# Oppgave 1: Koble til en lokal MCP-server

**Mål:** Legg til din første MCP-server selv, bruk den via agenten, og bruk den så selv med Inspector, uten AI.

Vi bruker **Playwright MCP**, en server fra Microsoft som lar agenten styre en nettleser: åpne sider, klikke, fylle ut skjemaer og ta skjermbilder. Den er nyttig i utvikling, for eksempel for å la agenten teste appen du lager på `localhost`.

En **lokal server** er et program som kjører på din maskin. Du forteller verktøyet ditt _hvilken kommando_ som starter serveren, så starter verktøyet den for deg. Playwright må være lokal fordi den styrer en nettleser på _din_ maskin.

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

Start verktøyet og skriv:

```
Bruk Playwright til å åpne https://modelcontextprotocol.io og fortell meg hva som står i hovedoverskriften.
```

Et nettleservindu åpnes, og agenten navigerer selv. Se på verktøykallene agenten gjør i terminalen. Legg merke til at navnene inneholder serverens navn (for eksempel `playwright` + `browser_navigate`).

Prøv gjerne en oppfølging:

```
Ta et skjermbilde av siden.
```

## 1c – Gjør det samme selv med Inspector

MCP Inspector lar deg teste en MCP-server direkte, **uten AI**. Den viser alle verktøyene serveren har, og lar deg kjøre dem selv.

**Stopp Playwright-serveren først.** Claude Code og OpenCode stopper serveren når du avslutter dem. Skriv `/exit` i chatten (eller trykk `Ctrl+C` to ganger). Hvis ikke kan den gamle serveren fortsatt holde på nettleseren, og Inspector-kopien får ikke åpnet den.

Åpne en ny terminal og kjør:

```bash
npx @modelcontextprotocol/inspector npx @playwright/mcp@latest
```

Inspector åpnes i nettleseren. Hvis ikke, åpne lenken som skrives ut i terminalen. Inspector leser ikke oppsettet ditt fra 1a. Den starter sin egen kopi av serveren med kommandoen du ga den.

1. Slå på bryteren ved serveren, så den kobler til.
2. Finn verktøylisten (**Tools**). Dette er nøyaktig den samme listen agenten leste i 1b.
3. Velg `browser_navigate`, skriv `https://modelcontextprotocol.io` i `url`-feltet og kjør verktøyet. Nå styrer _du_ nettleseren, ikke agenten.
4. Finn hovedoverskriften i svaret. Tips: let etter `heading` med `level=1`.

> **Spørsmål:** Hva er forskjellen på det du gjorde i Inspector og det agenten gjorde i 1b?

<details>
<summary>Svar</summary>

Begge snakker med den samme serveren og bruker de samme verktøyene. I Inspector velger du selv verktøy og fyller inn feltene. Via Claude Code/OpenCode gjør modellen det for deg, basert på beskrivelsene i verktøylisten.

</details>

## 1d – Hvor ble det lagret?

**Claude Code:** `claude mcp add` lagrer som standard serveren bare for deg, i dette prosjektet (scope `local`). Prøv:

```bash
claude mcp get playwright
```

Det finnes tre scopes:

| Scope              | Hvem får serveren                 | Hvor lagres den      |
| ------------------ | --------------------------------- | -------------------- |
| `local` (standard) | Bare deg, bare i dette prosjektet | `~/.claude.json`     |
| `project`          | Alle som kloner repoet            | `.mcp.json` i repoet |
| `user`             | Bare deg, i alle prosjekter       | `~/.claude.json`     |

**OpenCode:** serveren ligger i `opencode.json` i repoet, altså delt med alle som kloner det. Vil du ha den bare for deg selv i alle prosjekter, legger du den i `~/.config/opencode/opencode.json`.
