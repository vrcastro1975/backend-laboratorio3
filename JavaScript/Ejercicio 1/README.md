# Ejercicio 1 · Parseador CSV → objetos

**Qué pide el enunciado:** a partir de un **string CSV** (primera fila con nombres de columnas, filas siguientes con valores separados por comas), obtener un **array de objetos** (cada fila → un objeto). El enunciado pide usar además **destructuring**, **rest** y **spread operator** donde encaje. **Extra:** un segundo parámetro **`nAttrs`** para limitar cuántas columnas se reflejan en cada objeto.

**Recordemos qué significan estos conceptos:**

- **Destructuring (desestructuración):** forma de **asignar** variables leyendo “por dentro” un **array** u **objeto**: en lugar de hacer `x = arr[0]; y = arr[1]; …`, se escribe un **patrón** a la izquierda del `=` que encaja con la forma del valor y **rellena** cada nombre con la pieza correspondiente (también sirve en `import { a } from '...'`, que desestructura el objeto de exportaciones del módulo).

- **Rest (`...` como “resto”):** el `...` va en el **patrón** de la izquierda (o en la lista de **parámetros** de una función) y **solo** en la **última** posición: significa “**todo lo que no** cupo en las variables anteriores, **reunido** en un solo array (o en un solo parámetro `...args`)”. Agrupa lo sobrante; no construye un valor nuevo por sí solo.

- **Spread operator (`...` al expandir):** el mismo símbolo `...`, pero en el **lado de construir** valores: dentro de `[...algo]` o `{ ...algo }` significa “**vuelca aquí** los elementos de un iterable o las propiedades de un objeto”. Sirve para **copiar** o **mezclar** en un array u objeto **nuevo** sin partir de asignaciones posición a posición.

En detalle, cada idea con un ejemplo **tomado de este ejercicio**:

### Destructuring (desestructuración)

Sintaxis para **leer partes** de un valor compuesto y asignarlas a variables en una sola expresión, sin indexar a mano (`lines[0]`, `lines[1]`, etc.). Sirve con **arrays** y con **objetos**; lo que hace es “abrir” la estructura y dar nombre a cada trozo que interesa.

**En este ejercicio (`fromCSV.js`):** tras `trim`, `split` y `filter`, el array `lines` queda como la lista de líneas del CSV: la posición `0` es la cabecera (`id,name,surname,...`) y el resto son las filas de personas. La desestructuración del **primer** elemento en `headerLine` es la parte izquierda de esta línea:

```17:17:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 1/fromCSV.js
  const [headerLine, ...dataLines] = lines;
```

Aquí `headerLine` recibe exactamente esa primera cadena; lo que va después del primer elemento se agrupa con **rest** (siguiente apartado).

**En este ejercicio (`main.js`):** el import con llaves también es desestructuración: del objeto de exportaciones del módulo `./fromCSV.js` solo se extrae la función `fromCSV`.

```4:4:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 1/main.js
import { fromCSV } from './fromCSV.js';
```

### Rest (`...` como “resto”)

En **asignación** (o en parámetros de función), `...` junto a la **última** variable del patrón significa “todo lo que queda”. Se **agrupa** en un solo array (o se reúne en un solo parámetro); no es lo mismo que el spread al construir valores.

**En este ejercicio (`fromCSV.js`):** en la misma línea anterior, `...dataLines` recoge **todas las líneas de datos** después de la cabecera: con el **`datos.csv`** de este directorio son diez strings (una por persona), sin contar la línea `id,name,surname,...`. Ese array es el que luego recorre el `.map` para generar un objeto por fila.

### Spread operator (`...` al expandir)

En **construcción** o **copia**, `...` significa “**desplegar** aquí” los elementos de un iterable o las propiedades de un objeto. Sirve para copias superficiales o para volcar propiedades en un literal nuevo.

**En este ejercicio (`fromCSV.js`):** cuando **no** se pasa `nAttrs`, los valores de la fila se copian a un array nuevo con spread sobre las celdas partidas por comas; así queda explícito el operador en la solución:

```29:30:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 1/fromCSV.js
    const values =
      nAttrs === undefined ? [...cells] : cells.slice(0, attrCount);
```

Y al devolver cada fila como objeto, el spread vuelca las propiedades del objeto que devuelve `Object.fromEntries(pairs)` dentro de un **nuevo** literal (patrón pedido en el laboratorio):

```32:32:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 1/fromCSV.js
    return { ...Object.fromEntries(pairs) };
```

---

## Paso 1 · Fichero `datos.csv`

El CSV de ejemplo está en **`datos.csv`** en este directorio (cabecera `id,name,surname,...` y filas de ejemplo), sin comillas en los campos porque en este caso no hay comas dentro de los valores: basta con partir por `,`.

La idea es separar **datos** (fichero en disco) de **lógica** (`fromCSV` solo recibe un string; el origen del string da igual).

---

## Paso 2 · Proyecto Node con módulos ES

Se añadió **`package.json`** con `"type": "module"` para poder usar `import` / `export` entre `main.js` y `fromCSV.js`.

La implementación del parseador está en **`fromCSV.js`**; las pruebas que leen el disco y escriben en consola van en **`main.js`** (`fs.readFileSync` del CSV y llamadas a `fromCSV`).

### Por qué se reparte en varios ficheros

**Aclaración:** el **parseador** no está “partido en tres”: la función que cumple el enunciado vive solo en **`fromCSV.js`**. Los demás ficheros cumplen **otros** cometidos.

- **`fromCSV.js`:** aquí está la **regla de negocio** del laboratorio: recibe un **string** CSV y devuelve la colección de objetos. No abre ficheros ni escribe en consola; no sabe si el texto viene de `datos.csv`, de una API o de un literal en memoria. Eso la hace **reutilizable** y sencilla de probar (basta con pasarle un string).
- **`main.js`:** es el **punto de entrada** al ejecutar `node main.js`: lee el CSV desde disco (`datos.csv`), pasa ese string a `fromCSV` y muestra resultados por consola. Separa **entrada/salida** (fichero, terminal) de la **lógica pura** del parseador.
- **`package.json`:** no forma parte del parseador; es **configuración** del proyecto Node. En concreto, `"type": "module"` indica a Node que los `.js` se carguen como **ESM** (*ECMAScript Modules*, el sistema **estándar** de módulos de JavaScript con `import` y `export`), que es el que usan `main.js` y `fromCSV.js`. Sin esa pieza (u otra equivalente, por ejemplo ficheros `.mjs`), habría que apoyarse en otro sistema (p. ej. CommonJS con `require`).
- **`datos.csv`:** solo contiene **datos** de ejemplo del ejercicio; se podría sustituir por otro CSV siempre que la primera línea siga siendo la cabecera de columnas.

Unir **lectura + parseo + impresión** en un único `.js` sería posible, pero se pierde la separación entre **módulo reutilizable** (`fromCSV`) y **programa de prueba** (`main`).

---

## Paso 3 · Del string completo a líneas útiles

Se aplica `trim()` al string para quitar saltos o espacios colados al inicio o al final.

Se parte por líneas con `split(/\r?\n/)` para que funcione tanto con finales de línea Windows (`\r\n`) como Unix (`\n`).

Se filtran líneas vacías para no generar objetos basura.

Si tras eso no queda ninguna línea, la función devuelve **`[]`** directamente.

---

## Paso 4 · Cabecera frente a filas de datos (destructuring + rest)

La primera línea es la cabecera; todo lo demás son filas de registros.

Con **destructuring** y **rest** queda explícito:

`const [headerLine, ...dataLines] = lines;`

- `headerLine`: texto con los nombres de columnas separados por comas.
- `dataLines`: el resto de líneas, cada una una fila.

De `headerLine` se obtiene `headers` con `split(',')`: son las claves que tendrá cada objeto.

---

## Paso 5 · Comportamiento del extra `nAttrs`

Si el segundo argumento **no** se informa, cada objeto incluye **todas** las columnas de la cabecera (tantas propiedades como elementos en `headers`).

Si se informa **`nAttrs`**, solo interesan las **primeras** columnas en el orden de la cabecera. El número se acota entre `0` y `headers.length` para no leer fuera del array.

Las claves que realmente se usan son `headers.slice(0, attrCount)` (en el código, variable `keys`).

---

## Paso 6 · Una fila → un objeto (spread)

Para cada elemento de `dataLines`:

1. `line.split(',')` da las celdas de esa fila.
2. Si hay límite de columnas, se toma un trozo de celdas alineado con `keys` (`slice(0, attrCount)`). Si no hay límite, se puede copiar el array de celdas con **spread** (`[...cells]`) para dejar visible el operador en la solución.
3. Se empareja cada entrada de `keys` con el valor en la misma posición; si falta celda, se usa cadena vacía para no dejar `undefined` suelto.
4. Se arma el objeto con **spread** sobre `Object.fromEntries` de los pares, por ejemplo `return { ...Object.fromEntries(pairs) };`, de modo que el resultado es un objeto plano nuevo por fila.

---

## Paso 7 · Cómo se probó

Desde este directorio:

```bash
node main.js
```

En consola se comprueba el array completo y, con el extra, variantes como `fromCSV(data, 2)`, `fromCSV(data, 3)` y `fromCSV(data, 4)`, comprobando que cada objeto lleva solo las primeras propiedades esperadas.

---

## Guía por ficheros: `fromCSV.js` y `main.js`

Aquí se resume **qué hace cada bloque** de los dos ficheros de código (sin entrar línea a línea).

### `fromCSV.js` (el parseador)

| Parte del fichero | Qué hace |
|-------------------|----------|
| **Comentario JSDoc** encima de la función | Documenta la firma: parámetros `csv` y `nAttrs` opcional, y que el retorno es un array de objetos con claves string y valores string. |
| **`export function fromCSV(csv, nAttrs)`** | Punto de entrada público: recibe el texto CSV completo y, opcionalmente, cuántas columnas incluir por fila. |
| **Construcción de `lines`** (`trim` → `split(/\r?\n/)` → `filter`) | Limpia bordes del string, parte en líneas físicas del fichero y descarta líneas vacías. Es el preprocesado común a todo el parseo. |
| **Guarda `if (lines.length === 0)`** | Si no queda ninguna línea útil, se devuelve `[]` y no se intenta leer cabecera ni datos. |
| **`const [headerLine, ...dataLines] = lines`** | Separa la **primera línea** (nombres de columnas) del **resto** (filas de datos) usando destructuring y rest. |
| **`headers = headerLine.split(',')`** | Convierte la cabecera en un array de nombres de propiedad, en el orden en que aparecen en el CSV. |
| **`attrCount` con `nAttrs === undefined ? … : Math.min(Math.max(0, nAttrs), …)`** | Decide cuántas columnas entran en juego: todas si no hay segundo argumento; si lo hay, un entero acotado entre 0 y el número de cabeceras (evita negativos y desbordes). |
| **`keys = headers.slice(0, attrCount)`** | Lista definitiva de claves que tendrá cada objeto (subconjunto inicial de la cabecera). |
| **`return dataLines.map(...)`** | Recorre cada línea de datos y devuelve un **nuevo** array con un objeto por fila. |
| **Dentro del `map`: `cells` y `values`** | `cells` parte la fila por comas. `values` o bien copia todas las celdas con spread (`[...cells]`) si no hay `nAttrs`, o bien recorta a `attrCount` celdas para alinearlas con `keys`. |
| **`pairs` con `keys.map((key, index) => [key, values[index] ?? ''])`** | Arma pares `[nombreColumna, valor]`; si falta celda para esa columna, se usa cadena vacía en lugar de `undefined`. |
| **`return { ...Object.fromEntries(pairs) }`** | Convierte los pares en un objeto y lo envuelve con spread para cumplir el patrón pedido y obtener un objeto plano por fila. |

### `main.js` (entrada desde disco y pruebas en consola)

| Parte del fichero | Qué hace |
|-------------------|----------|
| **`import fs` / `path` / `fileURLToPath`** | Trae las APIs de Node para leer ficheros, construir rutas y resolver la ruta del módulo actual en **ESM** (donde no existe `__dirname` global como en CommonJS). |
| **`import { fromCSV } from './fromCSV.js'`** | Enlaza el parseador definido en el otro fichero del mismo directorio. |
| **`__dirname = path.dirname(fileURLToPath(import.meta.url))`** | Calcula el directorio del fichero `main.js` en ejecución; así las rutas relativas a `datos.csv` funcionan aunque se ejecute `node main.js` desde cualquier sitio (la ruta al CSV se ancla al directorio del script). |
| **`fs.readFileSync(path.join(__dirname, 'datos.csv'), 'utf8')`** | Lee el CSV de ejemplo del disco como un **string** UTF-8, que es exactamente lo que espera `fromCSV`. |
| **`const data = csv`** | Deja el contenido en una variable con nombre alineado al enunciado (`data`); podría omitirse y pasar `csv` directo a `fromCSV`, pero deja claro el flujo “contenido del fichero → string → parseo”. |
| **Bloques `console.log` + `JSON.stringify(..., null, 2)`** | Imprime resultados legibles: primero **todos** los atributos (`fromCSV(data)`), luego tres pruebas del extra con `nAttrs` 2, 3 y 4, con títulos que identifican cada caso. `JSON.stringify` con sangría sustituye a `console.log` directo del array de objetos, que en consola sería menos claro. |

---

## Ficheros de este directorio

| Fichero        | Rol |
|----------------|-----|
| `datos.csv`    | CSV de entrada del ejercicio (fichero de datos oficial en este directorio). |
| `fromCSV.js`   | Exporta `fromCSV(csv, nAttrs?)`. |
| `main.js`      | Lee `datos.csv` y muestra ejemplos en consola. |
| `package.json` | `"type": "module"` para activar ESM en este paquete (definición en el Paso 2, viñeta de `package.json`). |
