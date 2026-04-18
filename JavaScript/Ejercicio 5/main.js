import { compact } from './compact.js';

const elements = [0, 1, false, 2, '', 3];

console.log(compact(123));
console.log(compact(null));
console.log(compact(elements));
console.log(compact({}));
console.log(
  compact({
    price: 0,
    name: 'cloud',
    altitude: NaN,
    taste: undefined,
    isAlive: false,
  }),
);
