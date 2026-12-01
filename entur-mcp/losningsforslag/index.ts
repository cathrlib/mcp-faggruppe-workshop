// Løsningsforslag – ikke kikk før du har prøvd selv 🙈
// Kjør med: node losningsforslag/index.ts (fra entur-mcp/)

import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { hentAvganger, klokkeslett, planleggReise, sokHoldeplass } from "../src/entur.ts";

const server = new McpServer({ name: "entur", version: "1.0.0" });

const TRANSPORTMIDDEL: Record<string, string> = {
  bus: "Buss",
  coach: "Ekspressbuss",
  tram: "Trikk",
  metro: "T-bane",
  rail: "Tog",
  water: "Båt",
  air: "Fly",
  foot: "Gå",
};
const norsk = (modus: string) => TRANSPORTMIDDEL[modus] ?? modus;

server.registerTool(
  "finn_holdeplass",
  {
    title: "Finn holdeplass",
    description:
      "Søker etter holdeplasser/stasjoner for kollektivtransport i Norge ut fra navn. " +
      "Returnerer holdeplassens id (f.eks. NSR:StopPlace:58404), som trengs av andre Entur-verktøy.",
    inputSchema: z.object({
      sok: z.string().describe("Navnet (eller deler av navnet) på holdeplassen, f.eks. 'Nationaltheatret'"),
    }),
  },
  async ({ sok }) => {
    const treff = await sokHoldeplass(sok);
    if (treff.length === 0) {
      return { content: [{ type: "text", text: `Fant ingen holdeplasser for "${sok}".` }] };
    }
    const linjer = treff.map((h) => `- ${h.navn} (id: ${h.id}) – ${h.transportmidler.join(", ")}`);
    return { content: [{ type: "text", text: linjer.join("\n") }] };
  },
);

server.registerTool(
  "neste_avganger",
  {
    title: "Neste avganger",
    description:
      "Viser de neste avgangene (med sanntid der det finnes) fra en holdeplass. " +
      "Krever holdeplassens id – bruk finn_holdeplass først hvis du bare har navnet.",
    inputSchema: z.object({
      holdeplassId: z.string().describe("Holdeplassens id, f.eks. 'NSR:StopPlace:58404'"),
      antall: z.number().int().min(1).max(30).default(10).describe("Hvor mange avganger som skal vises"),
    }),
  },
  async ({ holdeplassId, antall }) => {
    try {
      const { holdeplass, avganger } = await hentAvganger(holdeplassId, antall);
      const linjer = avganger.map((a) => {
        const tid = klokkeslett(a.forventet);
        const forsinket = a.forventet !== a.planlagt ? ` (rutetid ${klokkeslett(a.planlagt)})` : "";
        const plattform = a.plattform ? `, plattform ${a.plattform}` : "";
        const innstilt = a.innstilt ? " ❌ INNSTILT" : "";
        return `${tid}  ${norsk(a.transportmiddel)} ${a.linje} → ${a.destinasjon}${plattform}${forsinket}${innstilt}`;
      });
      return { content: [{ type: "text", text: `Neste avganger fra ${holdeplass}:\n${linjer.join("\n")}` }] };
    } catch (err) {
      // isError: true forteller agenten at kallet feilet, så den kan prøve noe annet.
      return { isError: true, content: [{ type: "text", text: `Klarte ikke hente avganger: ${String(err)}` }] };
    }
  },
);

server.registerTool(
  "planlegg_reise",
  {
    title: "Planlegg reise",
    description:
      "Finner reiseforslag med kollektivtransport mellom to holdeplasser i Norge, med avgang nå. " +
      "Krever id for begge holdeplassene – bruk finn_holdeplass først hvis du bare har navnene.",
    inputSchema: z.object({
      fraHoldeplassId: z.string().describe("Id til holdeplassen reisen starter fra"),
      tilHoldeplassId: z.string().describe("Id til holdeplassen reisen går til"),
      antall: z.number().int().min(1).max(5).default(3).describe("Hvor mange reiseforslag som skal vises"),
    }),
  },
  async ({ fraHoldeplassId, tilHoldeplassId, antall }) => {
    try {
      const forslag = await planleggReise(fraHoldeplassId, tilHoldeplassId, antall);
      if (forslag.length === 0) {
        return { content: [{ type: "text", text: "Fant ingen reiseforslag." }] };
      }
      const tekst = forslag
        .map((f, i) => {
          const etapper = f.etapper
            .map((e) => {
              const linje = e.linje ? ` ${e.linje}` : "";
              return `   ${klokkeslett(e.avgang)}–${klokkeslett(e.ankomst)}  ${norsk(e.transportmiddel)}${linje}: ${e.fra} → ${e.til}`;
            })
            .join("\n");
          return `Forslag ${i + 1}: ${klokkeslett(f.avgang)} → ${klokkeslett(f.ankomst)} (${f.varighetMinutter} min)\n${etapper}`;
        })
        .join("\n\n");
      return { content: [{ type: "text", text: tekst }] };
    } catch (err) {
      return { isError: true, content: [{ type: "text", text: `Klarte ikke planlegge reisen: ${String(err)}` }] };
    }
  },
);

await server.connect(new StdioServerTransport());
console.error("Entur MCP-server (løsningsforslag) kjører (stdio)");
