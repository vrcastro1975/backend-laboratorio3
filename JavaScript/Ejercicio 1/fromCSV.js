/**
 * Parsea un string CSV (cabecera + filas separadas por comas) a un array de objetos.
 * @param {string} csv
 * @param {number} [nAttrs] - Si se informa, solo se incluyen las primeras n columnas en cada objeto.
 * @returns {Record<string, string>[]}
 */
export function fromCSV(csv, nAttrs) {
  const lines = csv
    .trim()
    .split(/\r?\n/)
    .filter((line) => line.length > 0);

  if (lines.length === 0) {
    return [];
  }

  const [headerLine, ...dataLines] = lines;
  const headers = headerLine.split(',');

  const attrCount =
    nAttrs === undefined
      ? headers.length
      : Math.min(Math.max(0, nAttrs), headers.length);

  const keys = headers.slice(0, attrCount);

  return dataLines.map((line) => {
    const cells = line.split(',');
    const values =
      nAttrs === undefined ? [...cells] : cells.slice(0, attrCount);
    const pairs = keys.map((key, index) => [key, values[index] ?? '']);
    return { ...Object.fromEntries(pairs) };
  });
}
