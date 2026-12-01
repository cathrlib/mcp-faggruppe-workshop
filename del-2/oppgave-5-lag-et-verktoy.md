# Oppgave 5: Lag ditt første verktøy

**Mål:** Legg til et nytt verktøy i serveren din, og se at agenten kombinerer flere verktøy for å svare på et spørsmål.

`finn_holdeplass` gir deg bare en id. Det er ikke spesielt nyttig alene. Nå skal du lage verktøyet `neste_avganger`, som bruker id-en til å hente de neste avgangene fra holdeplassen.

## 5a – Legg til verktøyet

Åpne `entur-mcp/src/index.ts`, og finn linjen `// Oppgave 5: lim inn neste_avganger her`. Lim inn koden under:

```ts
server.registerTool(
  "neste_avganger",
  {
    title: "Neste avganger",
    description:
      "Viser de neste avgangene fra en holdeplass, med sanntid. " +
      "Krever holdeplassens id – bruk finn_holdeplass først hvis du bare har navnet.",
    inputSchema: z.object({
      holdeplassId: z.string().describe("Holdeplassens id, f.eks. 'NSR:StopPlace:58404'"),
    }),
  },
  async ({ holdeplassId }) => {
    const { holdeplass, avganger } = await hentAvganger(holdeplassId, 10);

    const linjer = avganger.map(
      (a) => `${klokkeslett(a.forventet)}  ${a.linje} → ${a.destinasjon}`,
    );
    return { content: [{ type: "text", text: `Neste avganger fra ${holdeplass}:\n${linjer.join("\n")}` }] };
  },
);
```

Åpne `entur-mcp/src/index.ts` og finn koden du nettopp limte inn. Finn de fire delene fra 4a:

- **Navn:** det første argumentet til `registerTool` – hva heter verktøyet?
- **Beskrivelse:** tekststrengen i `description` – hva står det der om `finn_holdeplass`? Dette er alt agenten får vite om når den skal bruke verktøyet.
- **Input-skjema:** `z.object(...)` – hvilket felt forventer verktøyet å få inn?
- **Funksjon:** `async ({ holdeplassId }) => { ... }` – hva gjør den med feltet den får inn?

## 5b – Test verktøyet med Inspector

Serveren må startes på nytt for å få med endringen. Stopp Inspector med `Ctrl+C` og start den igjen fra `entur-mcp/`:

```bash
npx @modelcontextprotocol/inspector node src/index.ts
```

1. Koble til og åpne Tools. Nå skal du se to verktøy
2. Velg `neste_avganger`, skriv `NSR:StopPlace:58404` i `holdeplassId`-feltet og kjør verktøyet
3. Du skal få en liste med avganger fra Nationaltheatret

## 5c – La agenten bruke verktøyet

Agenten starter serveren når den selv starter. Avslutt Claude Code eller OpenCode og start på nytt, slik at den får med det nye verktøyet.

Gi agenten følgende oppgave:

```
Når går neste T-bane fra Nationaltheatret?
```

Se på hvilke verktøy agenten kaller, og i hvilken rekkefølge.

### Hva har du egentlig gjort?

Du spurte etter et navn, men `neste_avganger` trenger en id. Agenten fant ut av det selv:

```
Du → modellen → finn_holdeplass("Nationaltheatret")  → NSR:StopPlace:337
              → neste_avganger("NSR:StopPlace:337")  → avganger
```

Du skrev ingen kode som kobler de to verktøyene sammen. Modellen leste beskrivelsene og valgte rekkefølgen på egen hånd.

> **Ekstra:** Legg til et valgfritt `antall` i input-skjemaet, så agenten kan be om flere eller færre avganger: `antall: z.number().default(10).describe("Hvor mange avganger som skal vises")`. Bruk `antall` i stedet for `10` i funksjonen.
