import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { winnerByYear } from './winnerByYear.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raw = fs.readFileSync(path.join(__dirname, 'datos.json'), 'utf8');
const data = JSON.parse(raw);

console.log(winnerByYear(data, 1998));
console.log(winnerByYear(data, 1999));
console.log(winnerByYear(data, 2000));
console.log(winnerByYear(data, 2001));
console.log(winnerByYear(data, 2002));
console.log(winnerByYear(data, 2003));
console.log(winnerByYear(data, 2004));
