import { mkdirSync, writeFileSync } from 'fs';
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
const excuse = "In my defense, the lady in seat 4 pulled the cord, the mirror showed a man waving like he was flagging a taxi to the airport, and my schedule was already four minutes behind and sweating.";
writeFileSync(out + '/entry.txt', excuse);
console.log(excuse);

// one sentence, spoken by the bus
