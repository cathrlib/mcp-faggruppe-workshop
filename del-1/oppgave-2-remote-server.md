# Oppgave 2: Koble til en remote MCP-server Figma

**Mål:** Koble til en remote MCP-server, gi AI-agenten tilgang til et Figma-design, og bruk designet som grunnlag for å bygge en applikasjon.

I forrige oppgave koblet du til en MCP-server som kjørte lokalt på maskinen din. Nå skal du koble til en remote MCP-server. Forskjellen er at denne serveren kjører et annet sted, og du kobler til den via en URL i stedet for å starte den med en kommando.

I denne oppgaven skal du bruke en ferdig julekalenderdesign i Figma som utgangspunkt for å bygge en fungerende julekalender i React-appen din.

Vi skal koble til Figma sin MCP-server. Den lar AI-agenten hente informasjon om design, komponenter, layout og andre detaljer fra Figma-filer, slik at den kan bruke dette som kontekst når den skriver kode.

Figma-fil: <https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender>

---

## 2a – Koble til og logg inn

En remote MCP-server kjører på en ekstern server. I stedet for å fortelle klienten hvilken kommando den skal kjøre, oppgir du en URL til serveren.

Figma MCP krever at du logger inn for å gi tilgang til designene dine. Dette gjøres med OAuth, som lar deg godkjenne tilgangen via nettleseren uten å måtte dele passordet ditt med AI-agenten.

Stå i repo-mappen.

**Claude Code**:

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Start `claude`, skriv `/mcp`, velg `figma` og logg inn i nettleseren.

> **Tips:** Har du koblet Figma til claude.ai, kan du se to Figma-servere i `/mcp`. Pass på at det er serveren du nettopp la til, `figma`, som er tilkoblet.

**OpenCode**

Legg til `figma` ved siden av `playwright` i `opencode.json`. Husk kommaet mellom dem:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "playwright": {
      "type": "local",
      "command": ["npx", "@playwright/mcp@latest"]
    },
    "figma": {
      "type": "remote",
      "url": "https://mcp.figma.com/mcp"
    }
  }
}
```

Kjør så `opencode mcp auth figma` og logg inn i nettleseren.

**Sjekk at serveren er tilkoblet:**

- **Claude Code:** skriv `/mcp` i chatten.
- **OpenCode:** kjør `opencode mcp list`.

`figma` skal stå som tilkoblet i listen.

> **Pass på antall kall:** Figma begrenser hvor mange MCP-kall du kan gjøre, og grensen avhenger av setet ditt. Hver gang agenten bruker et Figma-verktøy, er det ett kall. Hold deg til promptene i oppgaven, og unngå å be agenten prøve på nytt mange ganger.

---

## 2b – Fra design til kode

I mappen `julekalender/` ligger en nesten tom React-app.

**1. Start applikasjonen**

```bash
cd julekalender
npm run dev
```

Åpne <http://localhost:5173>. Der står det bare «Julekalender kommer her».

**2. Utforsk designet i Figma på designet.** Åpne [Figma-filen](https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender). Den har to sider (velg dem øverst i panelet til venstre):

- **Julekalender:** hele kalenderen med 24 luker. Luke 1 er åpen, resten er lukket.
- **Komponenter:** komponenten `Kalenderluke`, «oppskriften» alle lukene er laget av. Den har to varianter: **Åpen** og **Lukket**.

**3. Gi designet til AI agenten.** Agenten trenger å vite _hvilken_ frame den skal bygge. Det forteller du med en lenke til akkurat den framen:

1. Gå til siden **Julekalender**, klikk på navnet **Julekalender** rett over kalenderen (eller velg den i lagpanelet til venstre), høyreklikk og velg **Copy link to selection**. Lenken skal inneholde `node-id=11-18`.
2. Start verktøyet i **repo-mappen**, og skriv:

```
Implementer julekalenderen fra Figma i julekalender-appen, og vis den på forsiden: <LIM INN LENKEN TIL FIGMA FRAMEN HER>
```

```
https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender?node-id=11-18
```

**4. Se resultatet** på <http://localhost:5173>. I denne oppgaven har du koblet til en remote MCP-server og brukt den til å gi AI-agenten tilgang til et eksternt designverktøy.
