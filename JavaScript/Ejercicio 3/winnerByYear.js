/**
 * Nombres de las tres personas con mayor `ranking` en el `year` indicado.
 * No muta el array `arr`.
 * @param {{ ranking: number; year: number; name: string; id: number }[]} arr
 * @param {number} year
 * @returns {string[]}
 */
export function winnerByYear(arr, year) {
  const filtered = arr.filter((person) => person.year === year);
  if (filtered.length === 0) {
    return [];
  }
  return [...filtered]
    .sort((a, b) => b.ranking - a.ranking)
    .slice(0, 3)
    .map((person) => person.name);
}
