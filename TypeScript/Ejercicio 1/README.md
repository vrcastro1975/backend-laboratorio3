# Ejercicio 1 (TypeScript) · Interfaz `Student` y sustitución de `unknown`

**Qué pide el enunciado:** la definición de la interfaz **`Student`** que describa la forma de cada alumno del array y la **sustitución** de los tipos **`unknown`** del snippet por tipos correctos (array de estudiantes y parámetro de **`logStudent`**).

La estructura replica la de los ejercicios de **JavaScript** del mismo laboratorio: **`student.ts`** (contrato de tipos, como **`compact.js`** / **`normalize.js`**) y **`main.ts`** (programa que importa y ejecuta el snippet), más **`package.json`** y **`tsconfig.json`**.

**Recordemos qué significan estos conceptos:**

- **`interface` en TypeScript:** contrato con nombre que describe la **forma** de un objeto: qué propiedades existen y de qué tipo son. El compilador usa esa información para marcar errores si falta un campo o si un tipo no encaja.

- **Tipo `unknown`:** valor de tipo desconocido; es más seguro que `any` porque no se puede usar como string, número, etc. hasta aplicar **narrowing** (estrechamiento de tipos) al valor. Aquí se **reemplaza** por tipos concretos (`Student`, `Student[]`).

- **Anotaciones de tipo:** el `: Tipo` tras una variable, parámetro o retorno indica a TypeScript qué forma se pretende, de modo que el compilador **comprueba** el código frente a ese tipo.

En detalle, con **`student.ts`**:

```1:5:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 1/student.ts
export interface Student {
  name: string;
  age: number;
  occupation: string;
}
```

Y en **`main.ts`**: el array quedó anotado como **`Student[]`** y el parámetro desestructurado de **`logStudent`** como **`Student`**, de modo que **`forEach(logStudent)`** resulta coherente con la firma esperada por **`Array.prototype.forEach`**.

```1:3:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 1/main.ts
import type { Student } from './student.js';

const students: Student[] = [
```

```16:18:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 1/main.ts
const logStudent = ({ name, age }: Student) => {
  console.log(`  - ${name}, ${age}`);
};
```

1. **`import type`:** solo importa información de tipos en tiempo de compilación; no genera import en tiempo de ejecución si no hace falta (coherente con **`verbatimModuleSyntax`** en **`tsconfig.json`**).  
2. **Extensión `.js` en el import:** con **`module` / `moduleResolution`: `NodeNext`**, TypeScript espera la ruta del **fichero emitido** (`student.js` en **`dist/`** tras compilar), aunque el fuente sea **`student.ts`**.

---

## Paso 1 · Partir del snippet del enunciado

El contenido del snippet (array **`students`**, función **`logStudent`**, **`console.log`**) se ubicó en **`main.ts`**. Los **`unknown`** del enunciado de partida se sustituyeron por **`Student`** y **`Student[]`**.

---

## Paso 2 · `tsconfig.json` y `package.json`

**`tsconfig.json`** fija **`strict`**, salida en **`dist/`** y módulos alineados con **Node + ESM** (en **`package.json`**, **`"type": "module"`**).

**`package.json`** incluye **`typescript`** como dependencia de desarrollo y scripts:

- **`npm run typecheck`** → **`tsc --noEmit`** (comprobación de tipos **sin** escribir **`dist/`**).  
- **`npm run build`** → **`tsc`** (emisión de **`dist/*.js`**).  
- **`npm run start`** → **`node dist/main.js`** (ejecución del JavaScript ya emitido).

---

## Paso 3 · Comprobar y ejecutar

En esta entrega se dejó constancia de la verificación mediante la siguiente secuencia (desde el directorio del ejercicio):

### 1. `npm install`

Con **`npm install`** quedaron instaladas en **`node_modules/`** las dependencias declaradas en **`package.json`** (en este ejercicio, sobre todo el paquete **`typescript`**). Este paso no ejecuta el programa; solo prepara las herramientas. Si **`package.json`** no había cambiado respecto a una instalación previa, el gestor pudo mostrar el estado “up to date”.

### 2. `npm run typecheck` (`tsc --noEmit`)

El script **`npm run typecheck`** lanza **`tsc --noEmit`**, de forma que el compilador TypeScript **revisó** los ficheros **`.ts`** frente a los tipos (`Student`, `Student[]`, etc.). Cualquier incoherencia de tipos habría aparecido aquí como **error** en consola, con código de salida distinto de cero. La opción **`--noEmit`** implica que **no** se escribe la carpeta **`dist/`**: únicamente comprobación de tipos.

### 3. `npm run build` (`tsc`)

El script **`npm run build`** ejecuta **`tsc`** y **generó** JavaScript en **`dist/`** (por ejemplo **`dist/main.js`**), según **`tsconfig.json`**. Node ejecuta **`.js`**, no **`.ts`**; este paso tradujo el código tipado a ficheros que el intérprete puede cargar.

### 4. `npm run start` (`node dist/main.js`)

El script **`npm run start`** ejecuta **`node dist/main.js`**. Lo observado en la terminal fue la **salida en tiempo de ejecución** de los **`console.log`** del programa, no un informe del compilador.

La secuencia empleada en la práctica (instalación inicial o tras cambios en dependencias) quedó registrada así:

```bash
npm install
npm run typecheck
npm run build
npm run start
```

### Salida esperada y su significado

Al ejecutar **`npm run start`** en el entorno de prueba, delante del bloque del programa pudieron aparecer líneas propias de **npm** (nombre del script, comando invocado). El **programa** escribió el bloque siguiente (más el salto de línea final habitual):

```text
Students:
  - Patrick Berry, 25
  - Alice Garner, 34
```

| Línea en consola | Origen en el código | Qué comunica |
|------------------|---------------------|--------------|
| `Students:` | **`console.log('Students:')`** en **`main.ts`** | Título literal antes del listado; no recorre el array. |
| `  - Patrick Berry, 25` | Primera llamada a **`logStudent`** desde **`students.forEach(logStudent)`** | El primer objeto de **`students`** se pasa a **`logStudent`**; la función desestructura **`{ name, age }`** e imprime la plantilla con esos dos campos. |
| `  - Alice Garner, 34` | Segunda llamada a **`logStudent`** en el mismo **`forEach`** | Mismo mecanismo para el segundo elemento del array. |

Puntos a tener en cuenta:

- **`forEach`** recorre **`students`** en orden y, en cada paso, entrega **un** `Student` a **`logStudent`**. El número de líneas con guion coincide con la **longitud** del array (aquí, dos).
- En **`logStudent`** solo se usan **`name`** y **`age`**. El campo **`occupation`** sigue existiendo en cada objeto (y TypeScript lo exige por **`Student`**), pero **no** entra en el **`console.log`** de esa función, por eso no aparece en consola.
- Los tipos (`Student`, `Student[]`) actúan en **compilación**; en **ejecución** no se imprimen ni cambian esas cadenas: la salida sería la misma con el mismo código en JavaScript sin anotaciones.

```20:21:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 1/main.ts
console.log('Students:');
students.forEach(logStudent);
```

```16:18:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 1/main.ts
const logStudent = ({ name, age }: Student) => {
  console.log(`  - ${name}, ${age}`);
};
```

---

## Guía por ficheros: `student.ts`, `main.ts`, `tsconfig.json` y `package.json`

| Fichero / parte | Rol en esta entrega |
|-----------------|---------------------|
| **`student.ts`** | Declaración y exportación de la interfaz **`Student`**. |
| **`main.ts`** | Importación del tipo, definición de **`students`**, **`logStudent`** y la salida por consola. |
| **`tsconfig.json`** | Opciones del compilador TypeScript (`strict`, **`NodeNext`**, **`dist/`**). |
| **`package.json`** | ESM, scripts **`typecheck`**, **`build`**, **`start`** y dependencia **`typescript`**. |

---

## Ficheros de este directorio

| Fichero         | Rol |
|-----------------|-----|
| `student.ts`    | Interfaz **`Student`**. |
| `main.ts`       | Snippet tipado y ejecución de prueba. |
| `tsconfig.json` | Configuración TypeScript. |
| `package.json`  | Proyecto npm, ESM y TypeScript. |

Las carpetas **`dist/`** y **`node_modules/`** aparecen tras compilar o instalar; en el **`.gitignore`** del laboratorio constan como ignoradas.
