/**
 * Normaliza una colección a un objeto: claves = `id`, valores = copia del objeto sin `id`.
 * No muta `arr` ni los elementos originales (cada valor es un objeto nuevo vía spread).
 * Versión sin bucles explícitos (`map` + `Object.fromEntries`), opcional del enunciado.
 * @param {Array<{ id: string } & Record<string, unknown>>} arr
 * @returns {Record<string, Record<string, unknown>>}
 */
export function normalize(arr) {
  return Object.fromEntries(
    arr.map(({ id, ...rest }) => [id, { ...rest }]),
  );
}
