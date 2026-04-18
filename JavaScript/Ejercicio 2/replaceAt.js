/**
 * Devuelve una copia del array con `newElement` en la posición `index`.
 * No muta `arr`.
 * @template T
 * @param {T[]} arr
 * @param {number} index
 * @param {T} newElement
 * @returns {T[]}
 */
export function replaceAt(arr, index, newElement) {
  return [...arr.slice(0, index), newElement, ...arr.slice(index + 1)];
}
