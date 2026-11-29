# Oppgave 3: På egen hånd

**Mål:** Koble deg på en MCP-server uten oppskrift, slik du må gjøre neste gang.

## 3a – Finn en server du har bruk for

Tenk på et verktøy du bruker i jobben: Jira, Confluence, Notion, Linear, Sentry, en database …

Finn ut om det har en MCP-server. Tips:

- Søk etter «<verktøy> MCP server» og se etter **offisielle** servere fra leverandøren selv.
- Se i det offisielle MCP-registeret: <https://registry.modelcontextprotocol.io>

## 3b – Finn svar på tre spørsmål i dokumentasjonen

1. Er serveren **lokal** (en kommando) eller **remote** (en URL)?
2. Hvordan logger du inn: **OAuth**, **token**, eller ingenting?
3. Hva er kommandoen eller URL-en?

Da har du alt du trenger. Det er de samme stegene som i oppgave 1 og 2.

## 3c – Koble til og test

Legg til serveren, sjekk at den er tilkoblet (`/mcp` eller `opencode mcp list`), og be agenten gjøre noe nyttig med den.

> **Diskuter med sidemannen:**
> - Hvilken server valgte du, og var den lokal eller remote?
> - Var det noe i dokumentasjonen som var vanskelig å forstå?

## Ekstra: Del serveren med teamet

Vil du at alle som kloner et repo skal få samme server, legger du den i repoet:

- **Claude Code:** `claude mcp add --scope project ...` lagrer den i `.mcp.json`.
- **OpenCode:** legg den i `opencode.json` i repoet.

Hemmeligheter som tokens skal **aldri** committes. Bruk miljøvariabler i stedet:

- `.mcp.json`: `"Authorization": "Bearer ${GITHUB_PAT}"`
- `opencode.json`: `"Authorization": "Bearer {env:GITHUB_PAT}"`

Da må hver person sette sin egen miljøvariabel, men konfigurasjonen kan deles.
