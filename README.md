# MCP-workshop

En workshop om MCP-servere: fra lokal Playwright-server til remote Figma-server, forskjellen mellom MCP og skills, og til slutt din egen MCP-server.

## Del 1: Koble seg opp mot lokal og remote MCP server

1. [Oppgave 1: Koble til en lokal MCP-server: Playwright](del-1/oppgave-1-lokal-server.md)
2. [Oppgave 2: Koble til en remote MCP-server: Figma](del-1/oppgave-2-remote-server.md)
3. [Oppgave 3: Skill eller MCP?](del-1/oppgave-3-skill-og-mcp.md)

## Del 2: Lag din egen MCP-server

4. [Oppgave 4: Kjør og koble til din egen MCP-server](del-2/oppgave-4-din-egen-server.md)
5. [Oppgave 5: Lag ditt første verktøy](del-2/oppgave-5-lag-et-verktoy.md)
6. [Oppgave 6: Beskrivelsen er alt agenten ser](del-2/oppgave-6-beskrivelsen.md)

## Før du begynner

1. Sjekk at du har Node.js: `node --version` Mangler du det, installer en LTS-versjon fra [nodejs.org](https://nodejs.org)
2. Klon dette repoet og start `claude` eller `opencode` i repo-mappen
3. Installer avhengighetene til julekalender-appen: `cd julekalender && npm install`
4. Logg inn på Figma i nettleseren og åpne [workshop-filen](https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender)
5. Installer avhengighetene til MCP-serveren i del 2: `cd entur-mcp && npm install`. Del 2 krever Node.js 22.18 eller nyere
6. Sjekk at Entur svarer: `npm run sjekk-api` i `entur-mcp/`. Du skal få se avganger fra Nationaltheatret
