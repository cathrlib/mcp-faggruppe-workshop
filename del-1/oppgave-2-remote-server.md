# Oppgave 2: Koble til en remote MCP-server Figma

En **remote server** kjører hos noen andre, så du gir verktøyet en **URL** i stedet for en kommando. Figma-serveren henter _dine_ filer, så du må logge inn med **OAuth**: du logger inn i nettleseren, og verktøyet tar vare på innloggingen for deg.

Vi bruker en julekalender 🎄. I Figma-filen ligger en ferdig designet kalender. Du skal få agenten til å bygge den i React (2b).

Figma-fil: <https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender>

---

## 2a – Koble til og logg inn

Stå i repo-mappen.

**Claude Code**:

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Start `claude`, skriv `/mcp`, velg `figma` og logg inn i nettleseren.

> **Tips:** Har du koblet Figma til claude.ai, kan du se to Figma-servere i `/mcp`. Det går fint, men sjekk at det er den du nettopp la til (`figma`) som er tilkoblet.

**OpenCode** – legg til `figma` ved siden av `playwright` i `opencode.json`. Husk kommaet mellom dem:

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

**Test:**

```
Bruk Figma-verktøyet whoami og fortell meg hvem jeg er logget inn som, og hvilket sete jeg har i Bekk-organisasjonen.
```

> **Pass på antall kall:** Figma begrenser hvor mange MCP-kall du kan gjøre, og grensen avhenger av setet ditt. Hver gang agenten bruker et Figma-verktøy, er det ett kall. Hold deg til promptene i oppgaven, og unngå å be agenten prøve på nytt mange ganger.

---

## 2b – Fra design til kode

I mappen `julekalender/` ligger en nesten tom React-app.

**1. Start appen** i en egen terminal (den må kjøre mens du jobber):

```bash
cd julekalender
npm run dev
```

Åpne <http://localhost:5173>. Der står det bare «Julekalender kommer her».

**2. Se på designet.** Åpne [Figma-filen](https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender). Den har to sider (velg dem øverst i panelet til venstre):

- **Julekalender:** hele kalenderen med 24 luker. Luke 1 er åpen, resten er lukket.
- **Komponenter:** komponenten `Kalenderluke`, «oppskriften» alle lukene er laget av. Den har to varianter: **Åpen** og **Lukket**.

**3. Kopier lenken til kalenderen.** Agenten trenger å vite _hvilken_ frame den skal bygge. Det forteller du med en lenke til akkurat den framen:

1. Gå til siden **Julekalender**.
2. Klikk på navnet **Julekalender** rett over kalenderen (eller velg den i lagpanelet til venstre). Hele kalenderen skal få en blå ramme.
3. Høyreklikk og velg **Copy link to selection**.

Sjekk at lenken inneholder `node-id=11-18`. Det er ID-en til kalender-framen. Står det noe annet, har du markert noe annet enn hele kalenderen.

**4. Be agenten implementere den.** Start verktøyet i **repo-mappen** (der du la til serverne), og skriv:

```
Implementer julekalenderen fra Figma i julekalender-appen, og vis den på forsiden: <LIM INN LENKEN HER>
```

```
https://www.figma.com/design/MRrv4ypgJDRXNi4O0GmhIX/MCP-workshop-%E2%80%93-Julekalender?node-id=11-18
```

**5. Se resultatet** på <http://localhost:5173>. Ligner det på designet i Figma?

