# Oppgave 1: Lokal server og Inspector (12 min)

**Mål:** Koble til din første MCP-server, se hva den tilbyr, og forstå hvordan AI-en vet hvilket verktøy den skal bruke.

Vi bruker `server-everything` – en offisiell test- og demoserver fra MCP-prosjektet. Den gjør ingenting nyttig, men den viser frem alle MCP-funksjonene på ett sted. Tenk på den som en «hello world»-server.

## 1a – Koble til serveren (3 min)

Serveren er allerede satt opp i dette repoet. Åpne `.mcp.json` (Claude Code) eller `opencode.json` (OpenCode) og se på den.

> **Spørsmål:** Hva tror du `command` og `args` gjør?

Start verktøyet i repo-mappen:

- **Claude Code:** kjør `claude`. Du blir spurt om du vil godkjenne serveren fra `.mcp.json` – godkjenn. Skriv så `/mcp` og sjekk at `everything` er tilkoblet.
- **OpenCode:** kjør `opencode mcp list` og sjekk at `everything` er tilkoblet. Start så `opencode`.

## 1b – Se inni serveren med Inspector (5 min)

MCP Inspector er et verktøy som lar deg teste en MCP-server direkte, uten AI. Tenk på det som Postman for MCP-servere.

Åpne en **ny terminal** og kjør:

```bash
npx @modelcontextprotocol/inspector npx -y @modelcontextprotocol/server-everything
```

Inspector åpnes i nettleseren. Hvis ikke, åpne lenken som skrives ut i terminalen. Trykk **Connect**.

1. Gå til **Tools** og trykk **List Tools**. Hvor mange verktøy har serveren?
2. Finn verktøyet som legger sammen to tall. Les beskrivelsen og se hvilke input-felt det har.
3. Fyll inn to tall, trykk **Run Tool** og se på svaret.

## 1c – Koble det sammen (4 min)

Gå tilbake til Claude Code eller OpenCode og skriv:

```
Bruk MCP-serveren everything til å legge sammen 17 og 25.
```

Se på verktøykallet agenten gjør. Legg merke til at navnet inneholder serverens navn.

> **Diskuter med sidemannen:**
> - Hvordan visste agenten hvilket verktøy den skulle bruke, og hvilke felt den skulle fylle inn?
> - Hva er forskjellen på det du gjorde i Inspector og det agenten gjorde?

<details>
<summary>Svar</summary>

Agenten leste nøyaktig de samme verktøybeskrivelsene og input-feltene som du så i Inspector. MCP er bare en standard måte for en server å si «dette kan jeg gjøre, og slik ber du meg om det». Modellen velger, hosten utfører kallet.
</details>

**Ekstra:** Se på fanene **Resources** og **Prompts** i Inspector. Hva er forskjellen fra Tools?
