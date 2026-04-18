# Ejercicio 5 · `compact` (quitar valores falsy, sin mutar)

**Qué pide el enunciado:** una función **`compact(arg)`** con este comportamiento:

1. Si **`arg`** es un **array**, devolver un **nuevo** array **sin** elementos *falsy* (`false`, `0`, `""`, `null`, `undefined`, `NaN`, etc.).
2. Si **`arg`** es un **objeto** (plano, no array), devolver un **nuevo** objeto **sin** las propiedades cuyo **valor** sea *falsy*.
3. Con array u objeto, **no** se muta la entrada: siempre se construye una **estructura nueva**.
4. Si **`arg`** **no** es ni objeto “compactable” ni array (número, `null`, etc.), se **devuelve el mismo argumento** sin transformarlo.

Este ejercicio **no** usa fichero de datos externo: las pruebas del enunciado viven en **`main.js`**, igual que en los ejercicios que separan **lógica** (`compact.js`) y **entrada de prueba** (`main.js`).

**Recordemos qué significan estos conceptos:**

- **Valores truthy y falsy:** en un contexto booleano (`if`, `filter`, etc.), JavaScript trata como *falsy* entre otros `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` y `NaN`. **`Boolean(value)`** o **`filter(Boolean)`** siguen esa misma regla para alinear el resultado con los ejemplos del enunciado.

- **`Array.isArray(value)`:** distingue **arrays** de otros valores con `typeof value === 'object'` (por ejemplo objetos literales).

- **`Object.entries` + `Object.fromEntries`:** se obtienen pares `[clave, valor]` y, tras filtrar, se monta un **objeto nuevo** sin tocar el original.

En detalle, con **`compact.js`**:

```7:17:lemoncode-backend/Laboratorio 3. JS-TS/JavaScript/Ejercicio 5/compact.js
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
```

1. **`Array.isArray`:** rama **array** → **`filter(Boolean)`** devuelve un **array nuevo** sin elementos falsy; **`filter`** no modifica el array original.  
2. **Objeto plano:** `arg !== null` evita tratar **`null`** como objeto (en JavaScript `typeof null === 'object'`, pero el enunciado pide `compact(null) // null`).  
3. **`Object.entries` + `filter` + `fromEntries`:** solo entran en el resultado pares cuyo **valor** es truthy; el objeto devuelto es **nuevo**.  
4. **Resto de tipos:** se devuelve **`arg`** tal cual (`compact(123)`, `compact(null)`).

---

## Paso 1 · Distinguir array, objeto y el resto

Primero se comprueba si es **array**; si no, si es **objeto** distinto de **`null`** y que no sea array; en caso contrario se devuelve el argumento sin cambios.

---

## Paso 2 · Arrays y objetos sin mutar

En **arrays**, **`filter`** produce una copia superficial de referencias a elementos truthy. En **objetos**, no se reasigna nada sobre el objeto de entrada: solo se lee con **`Object.entries`** y se construye la salida con **`Object.fromEntries`**.

---

## Paso 3 · Proyecto Node con módulos ES

**`package.json`** incluye `"type": "module"` para que Node interprete los `.js` de este directorio como **ESM** (*ECMAScript Modules*, módulos estándar con `import` y `export`), como en **`compact.js`** y **`main.js`**.

### Por qué se reparte en varios ficheros

- **`compact.js`:** solo la función exportada.  
- **`main.js`:** los ejemplos del enunciado (`const elements`, varios `console.log(compact(...))`).  
- **`package.json`:** configuración de Node y activación de **ESM** (párrafo anterior).

---

## Paso 4 · Cómo se probó

Desde este directorio:

```bash
node main.js
```

La salida corresponde a los casos del enunciado: **`123`**, **`null`**, **`[1, 2, 3]`** (tras compactar el array de ejemplo), **`{}`**, y un objeto solo con **`name: 'cloud'`** (el formato exacto de comillas en consola depende de `console.log` / `util.inspect` de Node, pero los valores coinciden).

---

## Guía por ficheros: `compact.js`, `main.js` y `package.json`

| Fichero / parte | Qué hace |
|-----------------|----------|
| **`compact.js`** | Exporta `compact(arg)` con ramas por tipo; arrays y objetos planos → copia sin falsy; resto → mismo valor. |
| **`main.js`** | Importa `compact` y ejecuta las pruebas del enunciado (incluido `const elements` y `compact(elements)`). |
| **`package.json`** | `"type": "module"` para ESM (*ECMAScript Modules*; definición en el Paso 3). |

---

## Ficheros de este directorio

| Fichero        | Rol |
|----------------|-----|
| `compact.js`   | Exporta `compact(arg)`. |
| `main.js`      | Pruebas en consola alineadas con el enunciado. |
| `package.json` | `"type": "module"` para ESM (*ECMAScript Modules*; definición en el Paso 3). |
