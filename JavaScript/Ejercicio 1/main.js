import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fromCSV } from './fromCSV.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csv = fs.readFileSync(path.join(__dirname, 'datos.csv'), 'utf8');

const data = csv;

console.log('--- Todos los atributos ---');
console.log(JSON.stringify(fromCSV(data), null, 2));

console.log('\n--- nAttrs = 2 (id, name) ---');
console.log(JSON.stringify(fromCSV(data, 2), null, 2));

console.log('\n--- nAttrs = 3 (id, name, surname) ---');
console.log(JSON.stringify(fromCSV(data, 3), null, 2));

console.log('\n--- nAttrs = 4 (id, name, surname, gender) ---');
console.log(JSON.stringify(fromCSV(data, 4), null, 2));
