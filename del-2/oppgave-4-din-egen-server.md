# Oppgave 4: Kjør og koble til din egen MCP-server

**Mål:** Forstå hvordan en MCP-server er bygget opp, test den selv med MCP Inspector, og koble den til AI-agenten din.

I del 1 koblet du til servere andre har laget. Nå skal du bruke en server du selv har koden til. Den henter data fra Entur, som har åpne data om all kollektivtrafikk i Norge: holdeplasser, avganger og reiseruter.

Serveren ligger i `entur-mcp/`. Den har foreløpig bare ett verktøy, `finn_holdeplass`, som søker opp holdeplasser ut fra navn.

## 4a – Se på serveren

Åpne `entur-mcp/src/index.ts`. Filen har tre deler:

1. **Serveren:** `new McpServer(...)` gir serveren et navn og en versjon. Det er dette klienten ser når den kobler til.
2. **Verktøyet:** `server.registerTool(...)` legger til et verktøy. Et verktøy har fire ting:
   - et **navn**: `finn_holdeplass`
   - en **beskrivelse**: forteller modellen hva verktøyet gjør og når det skal brukes
   - et **input-skjema**: hvilke argumenter verktøyet tar, her `sok`
   - en **funksjon**: koden som kjører når verktøyet kalles
3. **Transporten:** `StdioServerTransport` betyr at klienten starter serveren og snakker med den via stdio, akkurat som Playwright i oppgave 1.

Selve kallene mot Entur ligger i `entur-mcp/src/entur.ts`. Den filen trenger du ikke endre.

## 4b – Test serveren med Inspector

Før vi gir serveren til agenten, tester vi den selv, akkurat som du gjorde med Playwright i 1c.

Stå i `entur-mcp/` og kjør:

```bash
npx @modelcontextprotocol/inspector node src/index.ts
```

1. Slå på tilkoblingen til serveren i Inspector
2. Åpne Tools. Du skal se ett verktøy: `finn_holdeplass`
3. Klikk på verktøyet og se på beskrivelsen og `sok`-feltet. Dette er alt agenten får vite om verktøyet
4. Skriv `Nationaltheatret` i `sok`-feltet og kjør verktøyet. Svaret inneholder en id, for eksempel `NSR:StopPlace:337`

La Inspector stå åpen, du trenger den igjen i oppgave 5.

## 4c – Koble serveren til agenten

Stå i repo-mappen.

**Claude Code**:

```bash
claude mcp add entur -- node "$(pwd)/entur-mcp/src/index.ts"
```

- `entur` er navnet _du_ gir serveren.
- Alt etter `--` er kommandoen som starter serveren. `$(pwd)` gjør stien absolutt, slik at serveren alltid blir funnet.

**OpenCode** – legg til `entur` i `opencode.json` i repo-mappen, ved siden av serverne fra del 1. Husk kommaet mellom dem:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "entur": {
      "type": "local",
      "command": ["node", "entur-mcp/src/index.ts"]
    }
  }
}
```

**Sjekk at serveren er tilkoblet**:

- **Claude Code:** kjør `claude mcp list`, eller start `claude` og skriv `/mcp`.
- **OpenCode:** kjør `opencode mcp list`.

`entur` skal stå som tilkoblet i listen.

Start Claude Code eller OpenCode, og gi agenten følgende oppgave:

```
Hva er holdeplass-id-en til Jernbanetorget?
```

Se at agenten kaller `finn_holdeplass` fra serveren din.

### Hva har du egentlig gjort?

Du har kjørt din egen MCP-server på to måter: selv med Inspector, og via AI-agenten. Serveren er den samme i begge tilfeller. Den vet ikke hvem som bruker den.

```
4b:  Du            → Inspector (klient)            → entur-mcp (din server) → Entur API
4c:  Du → modellen → Claude Code/OpenCode (klient) → entur-mcp (din server) → Entur API
```

> **Tips:** En stdio-server må aldri bruke `console.log()`. Stdout er kanalen klienten og serveren snakker gjennom, så en tilfeldig logglinje ødelegger kommunikasjonen. Bruk `console.error()` hvis du vil logge noe.
