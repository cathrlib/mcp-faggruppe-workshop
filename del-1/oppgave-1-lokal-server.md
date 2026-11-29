# Oppgave 1: Koble til en lokal MCP-server

**Mål:** Legg til din første MCP-server selv, sjekk at den virker, og bruk den.

Vi bruker **Playwright MCP**, en server fra Microsoft som lar agenten styre en nettleser: åpne sider, klikke, fylle ut skjemaer og ta skjermbilder. Den er nyttig i utvikling, for eksempel for å la agenten teste appen du lager på `localhost`.

En **lokal server** er et program som kjører på din maskin. Du forteller verktøyet ditt _hvilken kommando_ som starter serveren, så starter verktøyet den for deg. Playwright må være lokal fordi den styrer en nettleser på _din_ maskin.

## 1a – Legg til serveren

Stå i repo-mappen.

**Claude Code** – kjør i terminalen (ikke inne i Claude Code):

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

> **Spørsmål:** Hva tror du `npx` gjør?

<details>
<summary>Svar</summary>

`npx` laster ned en npm-pakke (hvis du ikke har den fra før) og kjører den. Derfor trenger du ikke installere serveren selv. `@latest` betyr at du alltid får nyeste versjon.

</details>

## 1b – Sjekk at den er tilkoblet

- **Claude Code:** kjør `claude mcp list`, eller start `claude` og skriv `/mcp`.
- **OpenCode:** kjør `opencode mcp list`.

Står `playwright` som tilkoblet? Bra!

## 1c – Bruk serveren

Start verktøyet og skriv:

```
Bruk Playwright til å åpne https://modelcontextprotocol.io og fortell meg hva som står i hovedoverskriften.
```

Et nettleservindu åpnes, og agenten navigerer selv. Se på verktøykallene agenten gjør i terminalen. Legg merke til at navnene inneholder serverens navn (for eksempel `playwright` + `browser_navigate`).

Prøv gjerne en oppfølging:

```
Ta et skjermbilde av siden.
```

> **Diskuter med sidemannen:**
>
> - Du skrev aldri hvilket verktøy agenten skulle bruke. Hvordan visste den det?

<details>
<summary>Svar</summary>

Når verktøyet kobler seg til serveren, spør det: «hva kan du gjøre?». Serveren svarer med en liste over verktøy, med navn, beskrivelse og hvilke input-felt de tar. Modellen leser den listen og velger verktøy selv. Verktøyet (Claude Code/OpenCode) utfører kallet.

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

> **Spørsmål:** Hvilket scope ville du brukt for en server hele teamet trenger? Og for en server du bare tester selv?

## Ekstra: Se inni serveren med Inspector

MCP Inspector lar deg teste en MCP-server direkte, **uten AI**. MCP Inspector viser alle verktøyene en MCP-server har, og lar deg kjøre dem selv, uten AI.

Åpne en ny terminal og kjør:

```bash
npx @modelcontextprotocol/inspector npx @playwright/mcp@latest
```

Inspector åpnes i nettleseren. Hvis ikke, åpne lenken som skrives ut i terminalen.

1. Trykk **Connect**.
2. Gå til **Tools** og trykk **List Tools**. Dette er nøyaktig den samme listen agenten leste i 1c.
3. Finn `browser_navigate`, skriv inn en URL og trykk **Run Tool**. Nå styrer _du_ nettleseren, ikke agenten.

> **Spørsmål:** Hva er forskjellen på det du gjorde i Inspector og det agenten gjorde i 1c?

<details>
<summary>Svar</summary>

Begge snakker med den samme serveren og bruker de samme verktøyene. I Inspector velger du selv verktøy og fyller inn feltene. Via Claude Code/OpenCode gjør modellen det for deg, basert på beskrivelsene i verktøylisten.

</details>
