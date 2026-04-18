# Ejercicio 3 · Top 3 por ranking y año

**Qué pide el enunciado:** una función **`winnerByYear(arr, year)`** que, dada una colección de objetos (con al menos `ranking`, `year`, `name`) y un año, devuelva un **array de strings** con los **`name`** de las **tres personas con mayor `ranking`** en ese año. Si no hay registros para ese año, debe devolverse **`[]`**.

### Origen de los datos

Los datos de trabajo de este ejercicio en el repositorio están en **`datos.json`**: un **array JSON** de objetos con `ranking`, `year`, `name`, `gender`, `id` y `surname`. Es el fichero **oficial** que lee `main.js`; se puede editar o sustituir sin tocar la lógica de `winnerByYear`.

**Recordemos qué significan estos conceptos:**

- **`Array.prototype.filter`:** devuelve un **nuevo** array con los elementos que cumplen una condición; no modifica el array original. Aquí sirve para quedarse solo con objetos cuyo `year` coincide con el año pedido.

- **`Array.prototype.sort`:** ordena **in place** (muta el array sobre el que se llama). Por eso se ordena sobre una **copia** (`[...filtered]`), no sobre el resultado de `filter` reutilizado de forma que afecte a otras referencias, y sin mutar el array `arr` de entrada.

- **`Array.prototype.map`:** devuelve un **nuevo** array transformando cada elemento. Tras ordenar y recortar a los tres primeros, se usa para obtener solo los **`name`**.

- **`Array.prototype.slice`:** aquí **`slice(0, 3)`** devuelve una copia con como máximo los tres primeros elementos del array ya ordenado.

En detalle, con el código de **`winnerByYear.js`**:

```8:16:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 3/winnerByYear.js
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
```

1. **`filter`:** deja solo personas del `year` indicado.  
2. **Guarda de vacío:** si no hay ninguna, se devuelve `[]` (caso de prueba con año `2004`).  
3. **Spread + `sort`:** se copia `filtered` con `[...filtered]` y se ordena esa copia por `ranking` descendente (`b.ranking - a.ranking`). Con el **orden estable** de `sort` en motores modernos, los empates en `ranking` conservan el orden relativo del filtro, alineado con las **salidas de referencia** del ejercicio.  
4. **`slice(0, 3)`:** se quedan solo las tres primeras posiciones.  
5. **`map`:** se proyecta cada objeto a su `name`.

---

## Paso 1 · Fichero `datos.json`

La colección de ejemplo vive en **`datos.json`** (formato JSON válido: comillas en claves y strings, sin comas finales).

---

## Paso 2 · Filtrar por año

Primero se reduce la colección a los objetos cuyo campo `year` coincide con el año pedido.

Si ese subconjunto está vacío (como en el ejemplo con `2004`), el resultado es **`[]`** y no hace falta ordenar ni recortar.

---

## Paso 3 · Ordenar por ranking descendente

Sobre la **copia** filtrada, se ordena por **`ranking`** de mayor a menor para que los mejores queden al principio.

---

## Paso 4 · Tomar solo los tres primeros nombres

Con **`slice(0, 3)`** se toman como máximo tres entradas; luego **`map`** extrae **`name`**.

---

## Paso 5 · Proyecto Node con módulos ES

Se usa **`package.json`** con `"type": "module"` para que Node cargue los `.js` como **ESM** (*ECMAScript Modules*, módulos estándar de JavaScript con `import` y `export`).

### Por qué se reparte en varios ficheros

- **`winnerByYear.js`:** solo la función; recibe un array en memoria (venga de JSON o de otro origen).
- **`datos.json`:** datos de ejemplo del ejercicio, legibles y editables sin ser código.
- **`main.js`:** lee el JSON del disco, hace `JSON.parse`, llama a `winnerByYear` y escribe en consola las pruebas previstas.
- **`package.json`:** configuración de Node; la activación de **ESM** se describe en el párrafo anterior de este paso.

---

## Paso 6 · Cómo se probó

Desde este directorio:

```bash
node main.js
```

Salidas esperadas: `1998` → `['Douglass', 'Randy', 'Monroe']`, …, `2004` → `[]`.

---

## Guía por ficheros: `winnerByYear.js`, `main.js` y `datos.json`

| Fichero / parte | Qué hace |
|-----------------|----------|
| **`winnerByYear.js` · JSDoc** | Documenta la función y el contrato mínimo de cada elemento (`ranking`, `year`, `name`, `id`). |
| **`winnerByYear.js` · cuerpo** | Tubo `filter` → copia con spread → `sort` → `slice(0, 3)` → `map` a `name`; retorno temprano `[]`. |
| **`main.js` · lectura** | `readFileSync` de `datos.json` y `JSON.parse` para obtener el array `data`. |
| **`main.js` · pruebas** | Siete `console.log` con los años de prueba (`1998` … `2004`). |
| **`datos.json`** | Los **30** registros de ejemplo (contenido oficial de datos en este repositorio). |

---

## Ficheros de este directorio

| Fichero           | Rol |
|-------------------|-----|
| `datos.json`      | Colección de entrada del ejercicio (fichero de datos oficial en este directorio). |
| `winnerByYear.js` | Exporta `winnerByYear(arr, year)`. |
| `main.js`         | Lee `datos.json` y ejecuta las pruebas previstas. |
| `package.json`    | `"type": "module"` para ESM (*ECMAScript Modules*; definición en el Paso 5). |
