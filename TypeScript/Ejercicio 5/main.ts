import { swap } from './swap.js';

let age: number, occupation: string;

[occupation, age] = swap(39, 'Placement officer');
console.log('Occupation: ', occupation);
console.log('Age: ', age);
