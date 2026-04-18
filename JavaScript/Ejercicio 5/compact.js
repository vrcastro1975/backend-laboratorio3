/**
 * Quita valores *falsy* de un **array** (elementos) o de un **objeto** plano (pares clave-valor).
 * No muta `arg`; si no es un array ni un objeto (incluido `null`), devuelve el mismo argumento.
 * @param {unknown} arg
 * @returns {unknown}
 */
export function compact(arg) {
  if (Array.isArray(arg)) {
    return arg.filter(Boolean);
  }
  if (arg !== null && typeof arg === 'object') {
    return Object.fromEntries(
      Object.entries(arg).filter(([, value]) => Boolean(value)),
    );
  }
  return arg;
}
