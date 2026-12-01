# Oppgave 6: Beskrivelsen er alt agenten ser

**Mål:** Lag et verktøy helt selv, og se hvor mye beskrivelsen betyr for om agenten bruker verktøyet riktig.

Agenten ser aldri koden din. Den ser bare navnet, beskrivelsen og input-skjemaet til hvert verktøy. I denne oppgaven skal du lage verktøyet `planlegg_reise`, og deretter se hva som skjer når beskrivelsen er dårlig.

## 6a – Lag planlegg_reise

Finn linjen `// Oppgave 6: lim inn planlegg_reise her` i `entur-mcp/src/index.ts`, og lim inn skjelettet under. Fyll inn de tre `TODO`-ene.

```ts
server.registerTool(
  "planlegg_reise",
  {
    title: "Planlegg reise",
    description: "TODO 1: skriv en beskrivelse",
    inputSchema: z.object({
      // TODO 2: legg til fraHoldeplassId og tilHoldeplassId
    }),
  },
  async ({ fraHoldeplassId, tilHoldeplassId }) => {
    const forslag = await planleggReise(fraHoldeplassId, tilHoldeplassId, 3);

    // TODO 3: gjør forslag om til tekst
    return { content: [{ type: "text", text: "TODO" }] };
  },
);
```

Hjelp til TODO-ene:

1. **Beskrivelse:** Hva gjør verktøyet, og hva trenger det? Se på beskrivelsen til `neste_avganger` for inspirasjon.
2. **Input-skjema:** Begge feltene er tekst. Bruk `z.string().describe("...")`, akkurat som `holdeplassId` i oppgave 5.
3. **Tekst:** Raskeste løsning er `JSON.stringify(forslag, null, 2)`. Agenten leser JSON fint.

Test verktøyet i Inspector, og start agenten på nytt. Gi agenten følgende oppgave:

```
Hvordan kommer jeg meg fra Oslo S til Oslo lufthavn nå?
```

Står du fast, ligger det et løsningsforslag i `entur-mcp/losningsforslag/index.ts`.

## 6b – Ødelegg beskrivelsen

Bytt ut beskrivelsen til `planlegg_reise` med:

```ts
description: "Henter data",
```

Fjern også `.describe(...)` fra de to feltene i input-skjemaet. Start agenten på nytt, og gi den samme oppgave som i 6a. Hva skjer nå?

Sett beskrivelsen tilbake når du er ferdig.

## 6c – Hva gjorde hva?

Koden i verktøyet var den samme i 6a og 6b. Det eneste som endret seg, var teksten agenten fikk se.

- **Navnet og beskrivelsen** avgjør _om_ agenten velger verktøyet.
- **Input-skjemaet** avgjør _hvordan_ den kaller det.
- **Funksjonen** avgjør _hva som skjer_, men den ser agenten aldri.

Dette er det samme som med skills i oppgave 3: en skill med en vag `description` blir aldri brukt, og et verktøy med en vag beskrivelse blir brukt feil eller ikke i det hele tatt. Forskjellen er hva de gir agenten. En skill gir agenten instruksjoner, mens MCP-serveren din ga den en helt ny evne: tilgang til sanntidsdata den aldri kunne visst om selv.

> **Tips:** Alle verktøybeskrivelser fra alle tilkoblede MCP-servere sendes med i konteksten, hele tiden. I Claude Code kan du skrive `/context` for å se hvor mye plass de tar. Koble bare til serverne du faktisk trenger.
