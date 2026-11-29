# Oppgave 3: Remote server med Figma (7 min)

**Mål:** Koble deg på en ekte remote MCP-server med innlogging, og bruk den sammen med skillen fra oppgave 2.

> **Viktig:** Figma begrenser hvor mange MCP-kall du kan gjøre, særlig på gratisplan eller med View-sete. Gjør bare kallene oppgaven ber om. Har du lite tilgang, jobb sammen med sidemannen.

## 3a – Legg til serveren selv (3 min)

Denne gangen legger du til serveren selv, så du vet hvordan du gjør det neste gang.

**Claude Code:**

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Start `claude`, skriv `/mcp`, velg `figma` og logg inn i nettleseren.

**OpenCode:** legg til dette under `mcp.servers` i `opencode.json`:

```json
"figma": { "type": "remote", "url": "https://mcp.figma.com/mcp" }
```

Kjør så `opencode mcp auth figma` og logg inn i nettleseren.

> **Spørsmål:** Hva er forskjellen på hvordan du la til denne serveren og `everything`?

## 3b – Hent et design (4 min)

Be agenten:

```
Bruk Figma-verktøyet whoami og fortell meg hvilken plan og sete jeg har.
```

Deretter:

```
Lag en React-komponent av denne framen i Figma: <LENKE TIL FRAME>
```

<!-- TODO: legg inn lenker til frames fra workshop-filen -->

Se på resultatet: brukte agenten både Figma-MCP-en og skillen?

> **Diskuter:**
> - Hva kom fra Figma, og hva kom fra skillen?
> - Agenten handler nå i Figma med *din* innlogging. Hva betyr det for hvilke servere du bør stole på?

**Ekstra:** Prøv framen «Rotete design». Hvordan påvirker kvaliteten på designet koden du får?
