import { replaceAt } from './replaceAt.js';

const elements = ['lorem', 'ipsum', 'dolor', 'sit', 'amet'];
const index = 2;
const newValue = 'furor';

const result = replaceAt(elements, index, newValue);

// Debe ser false: `result` es un array nuevo; `elements` no se mutó (distinta referencia).
console.log(result === elements);
console.log(result);
