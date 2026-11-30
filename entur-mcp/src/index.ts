// Din egen MCP-server mot Entur.
//
// En MCP-server består av tre deler:
//   1. Serveren  – et navn og en versjon
//   2. Verktøy   – navn, beskrivelse, input-skjema og en funksjon
//   3. Transport – hvordan klienten snakker med serveren

import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";
import { hentAvganger, klokkeslett, planleggReise, sokHoldeplass } from "./entur.ts";

// ── 1. Serveren ─────────────────────────────────────────────────────
const server = new McpServer({ name: "entur", version: "1.0.0" });

// ── 2. Verktøy ──────────────────────────────────────────────────────
server.registerTool(
  "finn_holdeplass",
  {
    title: "Finn holdeplass",
    description:
      "Søker etter holdeplasser og stasjoner for kollektivtransport i Norge ut fra navn. " +
      "Returnerer holdeplassens id (f.eks. NSR:StopPlace:337), som trengs av andre Entur-verktøy.",
    inputSchema: z.object({
      sok: z.string().describe("Navnet på holdeplassen, f.eks. 'Nationaltheatret'"),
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

// Oppgave 5: lim inn neste_avganger her

// Oppgave 6: lim inn planlegg_reise her

// ── 3. Transport ────────────────────────────────────────────────────
// stdio: klienten starter denne filen og snakker med den via stdin/stdout.
// Derfor: aldri console.log() her – det ødelegger kommunikasjonen.
// Bruk console.error() hvis du vil logge noe.
await server.connect(new StdioServerTransport());
console.error("Entur MCP-server kjører");
