# Ejercicio 4 · Normalizar colección a mapa por `id`

**Qué pide el enunciado:** una función **`normalize(arr)`** que reciba un **array de objetos** (cada uno con `id` y más propiedades) y devuelva **un objeto** cuyas **claves** sean los valores de **`id`** y cuyos **valores** sean **el mismo contenido del objeto pero sin la propiedad `id`**. Opcional del enunciado: si la primera versión usa bucles, reescribir **sin bucles** explícitos usando métodos de `Array.prototype`.

### Origen de los datos

Los datos de trabajo de este ejercicio en el repositorio están en **`datos.json`**: diez objetos con `id`, `nationality`, `language`, `capital`, `national_sport` y `flag`. Es el fichero **oficial** que lee `main.js`; se puede editar o sustituir sin tocar `normalize`.

**Recordemos qué significan estos conceptos:**

- **Destructuring + rest en objetos:** `const { id, ...rest } = item` separa la propiedad **`id`** del resto; **`rest`** es un objeto nuevo con todas las demás propiedades enumerables.

- **Spread operator (`...` al expandir):** `{ ...rest }` vuelca las propiedades de `rest` en un **objeto literal nuevo** (copia superficial), de modo que el resultado no comparte referencia con el trozo intermedio del `map` y queda claro el uso del operador.

- **`Object.fromEntries`:** a partir de un array de pares `[clave, valor]` construye un **único objeto**. Combinado con **`map`** evita bucles `for` explícitos.

- **`Array.prototype.map`:** devuelve un **nuevo** array transformando cada elemento; aquí cada elemento se convierte en el par `[id, objetoSinId]`.

En detalle, con **`normalize.js`**:

```11:15:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 4/normalize.js
export function normalize(arr) {
  return Object.fromEntries(
    arr.map(({ id, ...rest }) => [id, { ...rest }]),
  );
}
```

1. **`map`:** por cada ítem se desestructura `id` y **`...rest`** (rest).  
2. **Cada par `[id, { ...rest }]`:** la clave del mapa final es el UUID; el valor es un **objeto nuevo** sin `id` (spread sobre `rest`).  
3. **`Object.fromEntries`:** une todos los pares en un solo objeto.  
4. **`normalize([])`** devuelve `{}` (no hay pares).

No se muta **`arr`**: `map` devuelve un array nuevo; los objetos originales de la colección siguen intactos (se comprobó leyendo de nuevo **`collection`** en **`main.js`** después de llamar a `normalize`, o inspeccionando en consola).

---

## Paso 1 · Fichero `datos.json`

La colección de ejemplo vive en **`datos.json`** (UTF-8, banderas incluidas).

---

## Paso 2 · Implementar `normalize`

La firma es **`normalize(arr)`**. La versión entregada cumple el **opcional sin bucles** (`map` + `fromEntries`).

---

## Paso 3 · Proyecto Node con módulos ES

**`package.json`** incluye `"type": "module"` para que Node interprete los `.js` de este directorio como **ESM** (*ECMAScript Modules*, el sistema **estándar** de módulos de JavaScript con `import` y `export`), que es el que usan **`normalize.js`** y **`main.js`**.

En este paso se alinean también los roles: **`normalize.js`** (lógica), **`main.js`** (lee `datos.json`, llama a `normalize` y escribe en consola).

### Por qué se reparte en varios ficheros

- **`normalize.js`:** solo la función exportada.  
- **`datos.json`:** datos de ejemplo, editables sin tocar código.  
- **`main.js`:** entrada (`readFileSync` + `JSON.parse`) y prueba por consola.  
- **`package.json`:** configuración de Node; la activación de **ESM** se describe en el párrafo anterior de este paso.

---

## Paso 4 · Cómo se probó

Desde este directorio:

```bash
node main.js
```

Al ejecutar **`node main.js`**, la salida es un objeto con diez claves UUID y, en cada valor, `nationality`, `language`, etc., **sin** `id`. Se imprime con **`console.log(JSON.stringify(result, null, 2))`**: **JSON indentado** con **comillas dobles** en claves y cadenas, alineado con el **formato de referencia del enunciado**.

**Nota sobre las banderas (emoji) en consola:** la cadena sigue siendo UTF-8 válida; si en la terminal no se pintan bien pero al copiar y pegar sí, suele ser **fuente o terminal** (por ejemplo añadir **Noto Color Emoji** a la fuente de la terminal integrada). Eso no cambia el objeto que devuelve **`normalize`**.

### Curiosidad · `JSON.stringify` con `null` y `2`

El segundo argumento es un **replacer** (aquí **`null`**: no se filtran claves). El tercero es **espaciado** (`2` espacios por nivel): sirve para **leer** el JSON en consola sin tocar la lógica de **`normalize.js`**.

---

## Guía por ficheros: `normalize.js`, `main.js` y `datos.json`

| Fichero / parte | Qué hace |
|-----------------|----------|
| **`normalize.js`** | Exporta `normalize`; tubo `map` → `Object.fromEntries` con destructuring, rest y spread. |
| **`main.js`** | Resuelve `__dirname`, lee y parsea `datos.json`, asigna a `collection`, llama `normalize(collection)` y escribe **`console.log(JSON.stringify(result, null, 2))`** (comillas dobles, formato del enunciado). |
| **`datos.json`** | Los diez objetos de ejemplo (contenido oficial de datos en este directorio). |

---

## Ficheros de este directorio

| Fichero        | Rol |
|----------------|-----|
| `datos.json`   | Colección de entrada del ejercicio (fichero de datos oficial en este directorio). |
| `normalize.js` | Exporta `normalize(arr)`. |
| `main.js`      | Lee `datos.json`, normaliza y muestra con `JSON.stringify(result, null, 2)` (comillas dobles). |
| `package.json` | `"type": "module"` para ESM (*ECMAScript Modules*; definición en el Paso 3). |
