import { brotliDecompressSync } from 'node:zlib';
import { readFileSync, writeFileSync } from 'node:fs';
const code = brotliDecompressSync(readFileSync(new URL('./solver.mjs.br', import.meta.url)));
const tmp = `/tmp/rubiks-v6-${process.pid}.mjs`;
writeFileSync(tmp, code);
const { main } = await import(tmp);
main();
