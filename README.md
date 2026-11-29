# MCP-workshop

Lær hva MCP (Model Context Protocol) er, og hvordan du kobler deg på en MCP-server – slik at du vet hvordan du gjør det igjen neste gang.

## Del 1 (30 minutter)

| Tid | Hva |
|---|---|
| 5 min | Intro: hva er MCP? |
| 12 min | [Oppgave 1: Lokal server og Inspector](del-1/oppgave-1-lokal-server-og-inspector.md) |
| 6 min | [Oppgave 2: MCP vs. skills](del-1/oppgave-2-mcp-vs-skills.md) |
| 7 min | [Oppgave 3: Figma](del-1/oppgave-3-figma.md) |

Står du fast? Se [feilsøking](feilsoking.md).

## Før workshopen

Gjør dette på forhånd, så vi kan bruke tiden på MCP og ikke installasjon:

1. Installer en nyere LTS-versjon av [Node.js](https://nodejs.org).
2. Installer **ett** av disse verktøyene:
   - [Claude Code](https://docs.claude.com/en/docs/claude-code/overview) (krever Claude-abonnement eller API-nøkkel)
   - [OpenCode](https://opencode.ai) (kan brukes med flere modellleverandører)
3. Klon dette repoet og start verktøyet i repo-mappen (`claude` eller `opencode`). Sjekk at det starter.
4. Logg inn på Figma i nettleseren og åpne workshop-filen (lenke kommer).

## Hva er MCP? (kortversjonen)

- **Host**: appen du snakker med (Claude Code, OpenCode).
- **Klient**: hosten lager én klient per server den kobler seg til.
- **Server**: et program som gir AI-en tilgang til noe – verktøy, data eller handlinger.
- **Lokal server**: kjører som et program på din maskin. Hosten starter den for deg.
- **Remote server**: kjører på internett. Du peker på en URL og logger inn.

## Jukselapp: koble på en server senere

**Claude Code**

```bash
# Lokal server
claude mcp add <navn> -- npx -y <pakkenavn>

# Remote server
claude mcp add --transport http <navn> <url>

# Se status / logg inn (inne i Claude Code)
/mcp
```

Vil du dele oppsettet med teamet, legg serveren i `.mcp.json` i prosjektroten.

**OpenCode** – legg serveren i `opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "lokal-server": { "type": "local", "command": ["npx", "-y", "<pakkenavn>"] },
      "remote-server": { "type": "remote", "url": "<url>" }
    }
  }
}
```

```bash
opencode mcp list          # se status
opencode mcp auth <navn>   # logg inn på remote server
```
