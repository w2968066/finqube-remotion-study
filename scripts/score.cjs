// Generate a deterministic original electronic cue with a plucked arpeggio and soft kick.
const fs = require('node:fs');
const path = require('node:path');
const rate = 32000, seconds = 2722 / 60;
const samples = Buffer.alloc(Math.ceil(rate * seconds) * 2);
const beat = 60 / 112;
const roots = [45, 41, 48, 43];
const notes = [0, 7, 12, 15, 7, 12, 19, 7];
for (let i = 0; i < samples.length / 2; i++) {
  const t = i / rate, step = Math.floor(t / (beat / 2));
  const part = t % (beat / 2), pulse = t % beat;
  const root = roots[Math.floor(step / 16) % 4];
  const frequency = 440 * 2 ** ((root + notes[step % 8] + 12 - 69) / 12);
  const envelope = Math.min(1, part * 160) * Math.exp(-part * 13);
  const pluck = Math.sin(2 * Math.PI * frequency * part) * envelope;
  const kick = Math.sin(2 * Math.PI * (48 * pulse + 3 * (1 - Math.exp(-pulse * 30)))) * Math.exp(-pulse * 19);
  const bass = Math.sin(2 * Math.PI * 440 * 2 ** ((root - 69) / 12) * pulse) * Math.min(1, pulse * 80) * Math.exp(-pulse * 6);
  const fade = Math.min(1, t * 4, (seconds - t) / 1.6);
  samples.writeInt16LE(Math.round((.12 * pluck + .21 * kick + .12 * bass) * fade * 32767), i * 2);
}
const h = Buffer.alloc(44);
h.write('RIFF'); h.writeUInt32LE(36 + samples.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28);
h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(samples.length, 40);
const dir = path.join(__dirname, '..', 'public');
fs.mkdirSync(dir, {recursive:true});
fs.writeFileSync(path.join(dir,'score.wav'), Buffer.concat([h, samples]));
