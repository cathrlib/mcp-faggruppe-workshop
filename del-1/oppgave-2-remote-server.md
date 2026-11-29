# Oppgave 2: Koble til en remote MCP-server

**Mål:** Koble deg på ekte MCP-servere som kjører på internett, og lær de to vanligste måtene å logge inn på.

En **remote server** kjører hos noen andre. Du trenger ingen kommando, bare en **URL**. Til gjengjeld må du bevise hvem du er:

- **OAuth:** du logger inn i nettleseren, og verktøyet tar vare på innloggingen. (Figma)
- **Token:** du lager en nøkkel selv og sender den med i en header. (GitHub)

Gjør gjerne begge. Har du bare tid til én, velg den du tror du får mest bruk for.

---

## 2a – Figma (innlogging med OAuth)

> **Viktig:** Figma begrenser hvor mange MCP-kall du kan gjøre, særlig på gratisplan eller med View-sete. Gjør bare kallene oppgaven ber om.

**Claude Code:**

```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp
```

Start `claude`, skriv `/mcp`, velg `figma` og logg inn i nettleseren.

**OpenCode:** legg til dette under `mcp` i `opencode.json`:

```json
"figma": {
  "type": "remote",
  "url": "https://mcp.figma.com/mcp"
}
```

Kjør så `opencode mcp auth figma` og logg inn i nettleseren.

**Test:**

```
Bruk Figma-verktøyet whoami og fortell meg hvem jeg er logget inn som, og hvilken plan jeg har.
```

Deretter:

```
Hent denne framen fra Figma og beskriv hva den inneholder: <LENKE TIL FRAME>
```

<!-- TODO: legg inn lenke til en frame i workshop-filen -->

> **Spørsmål:** Hva er forskjellen på hvordan du la til denne serveren og Playwright i oppgave 1?

<details>
<summary>Svar</summary>

Playwright er en lokal server: du ga verktøyet en *kommando*, og verktøyet startet programmet på maskinen din. Figma er en remote server: du ga verktøyet en *URL*, og serveren kjører hos Figma. Derfor måtte du også logge inn.
</details>

---

## 2b – GitHub (innlogging med token)

GitHub sin MCP-server lar agenten lese repoer, issues og pull requests.

**1. Lag et token.** Gå til GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.

- Gi det et navn, for eksempel `mcp-workshop`, og kort levetid (for eksempel 7 dager).
- Under **Repository access**, velg **Public repositories**. Da kan tokenet bare lese offentlige repoer, og det holder for denne oppgaven.

**2. Legg tokenet i en miljøvariabel** i terminalen, så du slipper å lime det inn i kommandoer:

```bash
export GITHUB_PAT=<tokenet ditt>
```

**3. Legg til serveren.**

**Claude Code:**

```bash
claude mcp add --transport http github https://api.githubcopilot.com/mcp/ \
  --header "Authorization: Bearer $GITHUB_PAT"
```

**OpenCode:** legg til dette under `mcp` i `opencode.json`:

```json
"github": {
  "type": "remote",
  "url": "https://api.githubcopilot.com/mcp/",
  "headers": {
    "Authorization": "Bearer {env:GITHUB_PAT}"
  }
}
```

`{env:GITHUB_PAT}` betyr at OpenCode henter verdien fra miljøvariabelen. Selve tokenet havner aldri i filen.

**4. Test:**

```
Bruk GitHub-MCP-en og finn de 3 siste åpne issuene i repoet modelcontextprotocol/servers.
```

> **Diskuter med sidemannen:**
> - Hvorfor er det lurt å lage tokenet med så lite tilgang og så kort levetid som mulig?
> - Agenten bruker nå *din* innlogging. Hva betyr det for hvilke servere du bør stole på?

<details>
<summary>Svar</summary>

Agenten kan gjøre alt tokenet har lov til. Lekker tokenet, eller gjør agenten noe du ikke ba om, er skaden begrenset til det tokenet gir tilgang til. Det samme gjelder alle MCP-servere: de handler på dine vegne, så bruk offisielle servere fra leverandører du stoler på, og gi dem minst mulig tilgang.
</details>

**Ekstra:** Prøv å legge GitHub-serveren i `.mcp.json` med scope `project` (`--scope project`). Se i filen: står tokenet ditt der i klartekst? Hvorfor er det et problem hvis du committer filen? Se oppgave 3 for hvordan man løser det.
