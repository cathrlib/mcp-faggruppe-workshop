// Ferdig API-kode mot Entur. Du trenger ikke endre noe her i workshopen –
// fokuset i dag er MCP-serveren i index.ts, ikke HTTP-kall.
//
// Data: Inneholder data under Norsk lisens for offentlige data (NLOD)
// tilgjengeliggjort av Entur AS.

// Entur krever at alle klienter identifiserer seg med "<firma>-<applikasjon>".
const ET_CLIENT_NAME = "bekk-faggruppemcp";

const GEOCODER_URL = "https://api.entur.io/geocoder/v3/autocomplete";
const JOURNEY_PLANNER_URL = "https://api.entur.io/journey-planner/v3/graphql";

// ---------- Typer ----------

export type Holdeplass = {
  id: string; // f.eks. "NSR:StopPlace:337"
  navn: string; // f.eks. "Nationaltheatret, Oslo"
  transportmidler: string[]; // f.eks. ["rail", "metro"]
};

export type Avgang = {
  linje: string; // f.eks. "13"
  transportmiddel: string; // f.eks. "tram"
  destinasjon: string;
  plattform: string | null;
  planlagt: string; // ISO-tid
  forventet: string; // ISO-tid (sanntid hvis tilgjengelig)
  sanntid: boolean;
  innstilt: boolean;
};

export type Reiseetappe = {
  transportmiddel: string; // "foot", "bus", "rail", ...
  linje: string | null;
  fra: string;
  til: string;
  avgang: string;
  ankomst: string;
};

export type Reiseforslag = {
  avgang: string;
  ankomst: string;
  varighetMinutter: number;
  etapper: Reiseetappe[];
};

// ---------- Hjelpefunksjoner ----------

async function graphql<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const res = await fetch(JOURNEY_PLANNER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json", "ET-Client-Name": ET_CLIENT_NAME },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Entur svarte ${res.status} ${res.statusText}`);
  const body = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (body.errors?.length) throw new Error(body.errors.map((e) => e.message).join("; "));
  if (!body.data) throw new Error("Entur svarte uten data");
  return body.data;
}

/** Formaterer en ISO-tid som "HH:MM" i norsk tid. */
export function klokkeslett(iso: string): string {
  return new Date(iso).toLocaleTimeString("nb-NO", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Oslo",
  });
}

// ---------- 1. Søk etter holdeplass (Geocoder v3) ----------

export async function sokHoldeplass(sok: string, antall = 5): Promise<Holdeplass[]> {
  const url = new URL(GEOCODER_URL);
  url.searchParams.set("q", sok);
  url.searchParams.set("layers", "stopPlace");
  url.searchParams.set("limit", String(antall));
  url.searchParams.set("lang", "no");

  const res = await fetch(url, { headers: { "ET-Client-Name": ET_CLIENT_NAME } });
  if (!res.ok) throw new Error(`Entur svarte ${res.status} ${res.statusText}`);

  const body = (await res.json()) as {
    features: {
      properties: {
        id: string;
        names: { default: string; display?: string };
        transportModes?: { mode: string }[];
      };
    }[];
  };

  return body.features.map((f) => ({
    id: f.properties.id,
    navn: f.properties.names.display ?? f.properties.names.default,
    transportmidler: (f.properties.transportModes ?? []).map((t) => t.mode),
  }));
}

// ---------- 2. Neste avganger fra en holdeplass (Journey Planner v3) ----------

const AVGANGER_QUERY = /* GraphQL */ `
  query Avganger($id: String!, $antall: Int!) {
    stopPlace(id: $id) {
      name
      estimatedCalls(numberOfDepartures: $antall) {
        realtime
        cancellation
        aimedDepartureTime
        expectedDepartureTime
        destinationDisplay { frontText }
        quay { publicCode }
        serviceJourney { line { publicCode transportMode } }
      }
    }
  }
`;

export async function hentAvganger(
  holdeplassId: string,
  antall = 10,
): Promise<{ holdeplass: string; avganger: Avgang[] }> {
  type Svar = {
    stopPlace: {
      name: string;
      estimatedCalls: {
        realtime: boolean;
        cancellation: boolean;
        aimedDepartureTime: string;
        expectedDepartureTime: string;
        destinationDisplay: { frontText: string } | null;
        quay: { publicCode: string | null } | null;
        serviceJourney: { line: { publicCode: string | null; transportMode: string } };
      }[];
    } | null;
  };

  const data = await graphql<Svar>(AVGANGER_QUERY, { id: holdeplassId, antall });
  if (!data.stopPlace) throw new Error(`Fant ingen holdeplass med id ${holdeplassId}`);

  return {
    holdeplass: data.stopPlace.name,
    avganger: data.stopPlace.estimatedCalls.map((c) => ({
      linje: c.serviceJourney.line.publicCode ?? "?",
      transportmiddel: c.serviceJourney.line.transportMode,
      destinasjon: c.destinationDisplay?.frontText ?? "ukjent",
      plattform: c.quay?.publicCode || null,
      planlagt: c.aimedDepartureTime,
      forventet: c.expectedDepartureTime,
      sanntid: c.realtime,
      innstilt: c.cancellation,
    })),
  };
}

// ---------- 3. Planlegg reise mellom to holdeplasser (Journey Planner v3) ----------

const REISE_QUERY = /* GraphQL */ `
  query Reise($fra: String!, $til: String!, $antall: Int!) {
    trip(from: { place: $fra }, to: { place: $til }, numTripPatterns: $antall) {
      tripPatterns {
        expectedStartTime
        expectedEndTime
        duration
        legs {
          mode
          expectedStartTime
          expectedEndTime
          fromPlace { name }
          toPlace { name }
          line { publicCode }
        }
      }
    }
  }
`;

export async function planleggReise(
  fraHoldeplassId: string,
  tilHoldeplassId: string,
  antall = 3,
): Promise<Reiseforslag[]> {
  type Svar = {
    trip: {
      tripPatterns: {
        expectedStartTime: string;
        expectedEndTime: string;
        duration: number; // sekunder
        legs: {
          mode: string;
          expectedStartTime: string;
          expectedEndTime: string;
          fromPlace: { name: string | null };
          toPlace: { name: string | null };
          line: { publicCode: string | null } | null;
        }[];
      }[];
    };
  };

  const data = await graphql<Svar>(REISE_QUERY, {
    fra: fraHoldeplassId,
    til: tilHoldeplassId,
    antall,
  });

  return data.trip.tripPatterns.map((p) => ({
    avgang: p.expectedStartTime,
    ankomst: p.expectedEndTime,
    varighetMinutter: Math.round(p.duration / 60),
    etapper: p.legs.map((l) => ({
      transportmiddel: l.mode,
      linje: l.line?.publicCode ?? null,
      fra: l.fromPlace.name ?? "start",
      til: l.toPlace.name ?? "mål",
      avgang: l.expectedStartTime,
      ankomst: l.expectedEndTime,
    })),
  }));
}
