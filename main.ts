// Design notes for this entry:
// - The apology opens like a real excuse a manager might accept, which
//   makes the absurd turn funnier when it arrives.
// - "Neither of us found the office" pays the setup off by putting the
//   GPS and the driver in the same boat, lost together.
// Revision notes (second pass):
// - I checked the excuse still reads in one breath; a late excuse that
//   needs a second sentence has already lost the room.
// - The emotional-support beat stays before the payoff, because the
//   kindness is what makes the failure charming rather than careless.
// One Line: The Funniest Excuse for Being Late to Work. One line, at
// most 140 characters, written to /output/entry.txt. The GPS setup is
// relatable to any driver, and the twist turns the driver into its
// emotional support human instead of blaming traffic.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  "Sorry I'm late — my GPS said 'recalculating' so often I pulled over to support it emotionally, and neither of us found the office.";
const cap = 140;
if (entry.includes('\n')) throw new Error('Excuse must be a single line.');
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

for (const cue of ['GPS', 'recalculating', 'neither of us']) {
  if (!entry.includes(cue)) throw new Error(`Excuse is missing the ${cue} cue.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
console.log(entry);
