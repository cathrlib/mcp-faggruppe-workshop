// Rask sjekk av at Entur-API-et svarer, uten MCP i det hele tatt.
// Kjør med: npm run sjekk-api
import { hentAvganger, klokkeslett, planleggReise, sokHoldeplass } from "./entur.ts";

const treff = await sokHoldeplass("Nationaltheatret", 3);
console.log("Søk:", treff);

const { holdeplass, avganger } = await hentAvganger(treff[0].id, 3);
console.log(`\nNeste avganger fra ${holdeplass}:`);
for (const a of avganger) console.log(` ${klokkeslett(a.forventet)}  ${a.linje} ${a.destinasjon}`);

const [osloS] = await sokHoldeplass("Oslo S", 1);
const [gardermoen] = await sokHoldeplass("Oslo lufthavn", 1);
const forslag = await planleggReise(osloS.id, gardermoen.id, 1);
console.log(`\nReise ${osloS.navn} → ${gardermoen.navn}:`, JSON.stringify(forslag[0], null, 2));
