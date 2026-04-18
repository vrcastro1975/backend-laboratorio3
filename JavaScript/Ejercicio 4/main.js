import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalize } from './normalize.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const raw = fs.readFileSync(path.join(__dirname, 'datos.json'), 'utf8');
const collection = JSON.parse(raw);

const result = normalize(collection);
console.log(JSON.stringify(result, null, 2));
