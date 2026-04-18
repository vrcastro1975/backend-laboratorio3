# Ejercicio 2 · `replaceAt` sin mutar el array

**Qué pide el enunciado:** una función **`replaceAt(arr, index, newElement)`** que devuelva un **nuevo** array, idéntico a `arr` salvo por el elemento en la posición `index`, sustituido por `newElement`. El array de entrada **no** debe modificarse. Hay que usar **spread operator** y **`slice`**.

**Recordemos qué significan estos conceptos:**

- **Spread operator (`...` al expandir):** en el **lado de construir** un array u objeto, `...` **despliega** los elementos de un iterable (o las propiedades de un objeto) dentro del literal nuevo. Aquí sirve para **montar** el resultado final a partir de trozos sin mutar `arr` (vuelca el contenido de lo que devuelve `slice` y el valor suelto `newElement` en un único `[...]`).

- **`Array.prototype.slice`:** método que devuelve una **copia superficial** de un **segmento** del array (`arr.slice(inicio, fin)` con `fin` opcional). **No modifica** el array original. Si se omiten argumentos, se copia desde el inicio hasta el final; con `slice(0, index)` se obtienen las posiciones **antes** del índice, y con `slice(index + 1)` las que van **después** del elemento sustituido.

En detalle, con ejemplos **tomados de este ejercicio**:

### Spread operator (`...` al expandir)

La solución construye **un array nuevo** en una sola expresión: se expanden dos resultados de `slice` y, entre medias, va el elemento nuevo. Así ninguna operación escribe sobre `arr`.

```10:12:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 2/replaceAt.js
export function replaceAt(arr, index, newElement) {
  return [...arr.slice(0, index), newElement, ...arr.slice(index + 1)];
}
```

Con `index === 2` y el array del enunciado, `arr.slice(0, 2)` es `['lorem', 'ipsum']`, `newElement` es `'furor'`, y `arr.slice(3)` es `['sit', 'amet']`; el spread vuelca esos trozos en un solo array resultado.

### `slice`

Cada llamada a `slice` devuelve un **array nuevo** (posiblemente vacío) sin tocar `arr`. Por eso `elements` en `main.js` sigue siendo la misma referencia con los mismos valores después de `replaceAt`.

---

## Paso 1 · El ejemplo de referencia

El enunciado parte de algo como:

```js
const elements = ['lorem', 'ipsum', 'dolor', 'sit', 'amet'];
const index = 2;
const newValue = 'furor';
// resultado esperado: ['lorem', 'ipsum', 'furor', 'sit', 'amet']
// result === elements  →  false
```

La comprobación importante es que **`elements`** sigue igual después de llamar a la función: solo cambia el array **devuelto**.

---

## Paso 2 · Estrategia con `slice` y spread

Se monta el array nuevo en tres trozos sin tocar `arr`:

1. Todo lo que va **antes** del índice: `arr.slice(0, index)`.
2. El **valor nuevo** en la posición `index`.
3. Todo lo que va **después**: `arr.slice(index + 1)`.

Se unen en un solo array literal con **spread**:

`[...arr.slice(0, index), newElement, ...arr.slice(index + 1)]`

Con `slice`, los casos índice `0` o último elemento se resuelven sin casos especiales extra.

---

## Paso 3 · Detalles opcionales

Si en el futuro se quisiera endurecer la función, se podrían contemplar índices negativos o fuera de rango; el enunciado del laboratorio parte de índices válidos, así que no es obligatorio.

---

## Paso 4 · Proyecto Node con módulos ES

Se usa **`package.json`** con `"type": "module"` para cargar **`replaceAt.js`** y **`main.js`** como **ESM** (*ECMAScript Modules*, módulos estándar con `import` / `export`).

### Por qué se reparte en varios ficheros

- **`replaceAt.js`:** solo la función **`replaceAt`**; no imprime en consola ni define datos de prueba. Reutilizable y fácil de importar desde otro módulo o tests.
- **`main.js`:** ejecuta el ejemplo del enunciado y los `console.log` al correr `node main.js`.
- **`package.json`:** configuración de Node para ESM en este paquete.

---

## Paso 5 · Cómo se probó

Desde este directorio:

```bash
node main.js
```

Debe mostrarse primero **`false`** y después el array `['lorem', 'ipsum', 'furor', 'sit', 'amet']`.

### Nota: el `false` no es un fallo

La primera línea de salida viene de `console.log(result === elements)`. El operador **`===` entre dos arrays** no compara elemento a elemento: comprueba si **son el mismo objeto en memoria** (misma referencia).

- **`false`** es lo **correcto**: indica que `replaceAt` devolvió un **array nuevo** y dejó **`elements`** intacto. Si devolviera el mismo array mutado, saldría `true` y se habría incumplido el enunciado.

---

## Guía por ficheros: `replaceAt.js` y `main.js`

| Parte del fichero | Qué hace |
|-------------------|----------|
| **JSDoc** en `replaceAt.js` | Describe parámetros, retorno y que no se muta `arr`. |
| **`export function replaceAt(...)`** | Devuelve el array nuevo con `slice` + spread (ver tabla anterior en este README). |
| **`import { replaceAt } from './replaceAt.js'`** en `main.js` | Importa la función exportada (desestructuración del objeto de exportaciones del módulo). |
| **Constantes `elements`, `index`, `newValue`** | Reproducen el enunciado. |
| **`replaceAt(elements, index, newValue)`** | Genera `result` sin modificar `elements`. |
| **`console.log(result === elements)`** | Debe imprimir **`false`**: confirma que `result` no es la misma referencia que `elements` (array nuevo, sin mutar el original). |
| **`console.log(result)`** | Muestra el contenido esperado del nuevo array. |

---

## Ficheros de este directorio

| Fichero        | Rol |
|----------------|-----|
| `replaceAt.js` | Exporta `replaceAt` con `slice` y spread. |
| `main.js`      | Ejemplo del enunciado y `console.log`. |
| `package.json` | `"type": "module"` para activar ESM en este paquete (definición en el Paso 4). |
