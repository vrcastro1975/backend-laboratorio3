# Ejercicio 5 (TypeScript) · `swap` con genéricos y tupla

**Qué pide el enunciado:** tipar por completo la función **`swap`** mediante **genéricos** y **tupla** de retorno, de modo que desaparezcan los errores de compilación y la asignación **`[occupation, age] = swap(39, "Placement officer")`** sea coherente con los tipos declarados de **`occupation`** (**`string`**) y **`age`** (**`number`**).

La estructura del proyecto replica la del **ejercicio 4** (módulo de utilidad + **`main.ts`**, **`package.json`**, **`tsconfig.json`**). No se reutiliza **`Student`** ni el filtrado del ejercicio 4: solo se alineó la **plantilla de proyecto** y las herramientas; el contenido del enunciado es independiente.

**Recordemos qué significan estos conceptos:**

- **Parámetros de tipo (`<T, U>`):** **`swap`** se declara genérica en dos tipos; **`T`** corresponde al tipo de **`arg1`** y **`U`** al de **`arg2`**, de forma que el compilador puede relacionarlos con el valor de retorno.

- **Tipo tupla `[U, T]`:** el retorno es una tupla de **dos** posiciones en **orden fijo**: primero el tipo que antes era **`arg2`** (**`U`**), después el que era **`arg1`** (**`T`**). Así, al llamar **`swap(39, "Placement officer")`**, con **`T = number`** y **`U = string`**, el tipo inferido del retorno es **`[string, number]`**, que encaja con **`[occupation, age]`** cuando **`occupation`** es **`string`** y **`age`** es **`number`**.

- **Inferencia:** TypeScript deduce **`T`** y **`U`** a partir de los argumentos; no hace falta anotar **`swap<number, string>(...)`** en la llamada del enunciado.

En detalle, con **`swap.ts`**:

```1:3:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 5/swap.ts
export function swap<T, U>(arg1: T, arg2: U): [U, T] {
  return [arg2, arg1];
}
```

La firma **`(arg1: T, arg2: U): [U, T]`** es la pieza que une genéricos y tupla: el array devuelto **no** se tipa como **`(string | number)[]`**, sino como tupla, para conservar el orden de los tipos en la desestructuración.

En **`main.ts`** se importa **`swap`**, se declaran **`age`** y **`occupation`**, se asigna con la desestructuración del enunciado y se imprimen los valores.

---

## Paso 1 · Partir del ejercicio 4 como plantilla

Se reutilizaron **`package.json`** y **`tsconfig.json`** del **ejercicio 4** (mismos scripts **`typecheck`**, **`build`**, **`start`**, misma configuración **`NodeNext`** y **`strict`**). El código del enunciado se distribuyó en **`swap.ts`** (función exportada) y **`main.ts`** (prueba), análogo a **`student.ts`** + **`main.ts`** en el ejercicio 4.

---

## Paso 2 · Genéricos y tipo de retorno tupla

La función **`swap`** quedó tipada con dos parámetros de tipo y retorno **`[U, T]`**, de forma que **`tsc`** acepta la asignación **`[occupation, age] = swap(39, 'Placement officer')`**.

---

## Paso 3 · `package.json` y `tsconfig.json`

Sin cambios conceptuales respecto al **ejercicio 4**: ESM, salida en **`dist/`**, **`verbatimModuleSyntax`**.

---

## Paso 4 · Comprobar y ejecutar

En esta entrega se dejó constancia de la verificación mediante la siguiente secuencia (desde el directorio del ejercicio):

### 1. `npm install`

Con **`npm install`** quedaron instaladas en **`node_modules/`** las dependencias de **`package.json`** (principalmente **`typescript`**).

### 2. `npm run typecheck` (`tsc --noEmit`)

El script **`npm run typecheck`** lanzó **`tsc --noEmit`** para revisar los **`.ts`** sin escribir **`dist/`**.

### 3. `npm run build` (`tsc`)

El script **`npm run build`** ejecutó **`tsc`** y **generó** JavaScript en **`dist/`**.

### 4. `npm run start` (`node dist/main.js`)

El script **`npm run start`** ejecutó **`node dist/main.js`**.

```bash
npm install
npm run typecheck
npm run build
npm run start
```

### Salida obtenida y su significado

La consola muestra **`Occupation:`** seguido de **`Placement officer`** (cadena que ocupó la primera posición de la tupla devuelta por **`swap`**) y **`Age:`** seguido de **`39`** (segunda posición). Coincide con la intención del snippet: intercambiar número y cadena y desempaquetar en el orden **`[occupation, age]`**.

---

## Guía por ficheros: `swap.ts`, `main.ts`, `tsconfig.json` y `package.json`

| Fichero / parte | Rol en esta entrega |
|-----------------|---------------------|
| **`swap.ts`** | **`swap<T, U>(arg1, arg2): [U, T]`** exportada. |
| **`main.ts`** | Importación de **`swap`**, variables, desestructuración y **`console.log`**. |
| **`tsconfig.json`** | Opciones del compilador TypeScript (`strict`, **`NodeNext`**, **`dist/`**). |
| **`package.json`** | ESM, scripts **`typecheck`**, **`build`**, **`start`** y dependencia **`typescript`**. |

---

## Ficheros de este directorio

| Fichero         | Rol |
|-----------------|-----|
| `swap.ts`       | Función genérica **`swap`**. |
| `main.ts`       | Prueba del enunciado. |
| `tsconfig.json` | Configuración TypeScript. |
| `package.json`  | Proyecto npm, ESM y TypeScript. |

Las carpetas **`dist/`** y **`node_modules/`** aparecen tras compilar o instalar; en el **`.gitignore`** del laboratorio constan como ignoradas.
