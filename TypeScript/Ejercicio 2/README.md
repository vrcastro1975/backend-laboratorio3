# Ejercicio 2 (TypeScript) · Unión `User` = `Student` | `Teacher`

**Qué pide el enunciado:** partiendo de la interfaz **`Student`** del ejercicio anterior, la definición del tipo **`User`** de forma que un usuario sea **o** estudiante **o** profesor (**`Teacher`**), y el uso de **`User`** en las anotaciones necesarias para que el snippet **compile** y el array mixto quede bien tipado.

La estructura replica la del **ejercicio 1 TypeScript** del mismo laboratorio: ficheros **`.ts`** por rol (**`student.ts`**, **`teacher.ts`**, **`user.ts`**, **`main.ts`**), más **`package.json`** y **`tsconfig.json`**. La interfaz **`Student`** se **repite** en este directorio (misma forma que en el ejercicio 1) para que el proyecto sea **autónomo**; no se importa desde la carpeta del ejercicio 1.

**Recordemos qué significan estos conceptos:**

- **Tipo unión (`|`):** un valor puede ser de **uno u otro** tipo; TypeScript solo permite operaciones válidas para **ambas** ramas a menos que antes se aplique **narrowing** (estrechamiento de tipos); el ejercicio 3 del laboratorio profundiza en ello.

- **`interface Teacher`:** describe un profesor con **`subject`** en lugar de **`occupation`**, que es propia de **`Student`**.

- **`type User = Student | Teacher`:** alias de unión; cada **`User`** tiene al menos **`name`** y **`age`**; **`occupation`** o **`subject`** dependen de la rama concreta.

En detalle, con **`user.ts`**:

```1:5:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 2/user.ts
import type { Student } from './student.js';
import type { Teacher } from './teacher.js';

export type User = Student | Teacher;
```

En **`teacher.ts`** figura la interfaz del enunciado:

```1:5:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 2/teacher.ts
export interface Teacher {
  name: string;
  age: number;
  subject: string;
}
```

**`student.ts`** coincide con el ejercicio 1 (misma **`Student`**). En **`main.ts`**, el array quedó tipado como **`User[]`** y **`logUser`** como **`(…): User`**: cada literal puede interpretarse como **`Student`** (con **`occupation`**) o como **`Teacher`** (con **`subject`**), y **`forEach(logUser)`** resulta válido porque **`name`** y **`age`** existen en **ambas** ramas.

```1:3:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 2/main.ts
import type { User } from './user.js';

const users: User[] = [
```

```26:30:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 2/main.ts
const logUser = ({ name, age }: User) => {
  console.log(`  - ${name}, ${age}`);
};

users.forEach(logUser);
```

1. El snippet original tipaba **`users`** y **`logUser`** solo como **`Teacher`**, lo que **choca** con entradas que llevan **`occupation`** (alumnos).  
2. Con **`User[]`**, cada elemento se acepta si encaja con **`Student`** o con **`Teacher`**.  
3. **`logUser`** solo lee **`name`** y **`age`**, propiedades **comunes** a la unión; para esa desestructuración no fue necesario un **narrowing** (estrechamiento de tipos) adicional.

---

## Paso 1 · Partir del ejercicio 1 y del snippet

Se reutiliza la definición de **`Student`** (copiada en **`student.ts`**) y se añaden **`Teacher`** y **`User`**. El cuerpo del array y **`logUser`** / **`forEach`** siguen el enunciado, con anotaciones corregidas en **`main.ts`**.

---

## Paso 2 · `tsconfig.json` y `package.json`

Misma configuración que en el **ejercicio 1 TypeScript**: **`tsconfig.json`** con **`strict`**, **`NodeNext`**, salida en **`dist/`**; **`package.json`** con **`"type": "module"`** y scripts **`typecheck`**, **`build`**, **`start`**.

---

## Paso 3 · Comprobar y ejecutar

En esta entrega se dejó constancia de la verificación mediante la siguiente secuencia (desde el directorio del ejercicio):

### 1. `npm install`

Con **`npm install`** quedaron instaladas en **`node_modules/`** las dependencias declaradas en **`package.json`** (en este ejercicio, sobre todo el paquete **`typescript`**). Este paso no ejecuta el programa; solo prepara las herramientas. Si **`package.json`** no había cambiado respecto a una instalación previa, el gestor pudo mostrar el estado “up to date”.

### 2. `npm run typecheck` (`tsc --noEmit`)

El script **`npm run typecheck`** lanzó **`tsc --noEmit`**, de forma que el compilador TypeScript **revisó** los ficheros **`.ts`** frente a los tipos (`User`, `Student`, `Teacher`, `User[]`, etc.). Cualquier incoherencia de tipos habría aparecido aquí como **error** en consola, con código de salida distinto de cero. La opción **`--noEmit`** implica que **no** se escribe la carpeta **`dist/`**: únicamente comprobación de tipos.

### 3. `npm run build` (`tsc`)

El script **`npm run build`** ejecutó **`tsc`** y **generó** JavaScript en **`dist/`** (por ejemplo **`dist/main.js`**), según **`tsconfig.json`**. Node ejecuta **`.js`**, no **`.ts`**; este paso tradujo el código tipado a ficheros que el intérprete puede cargar.

### 4. `npm run start` (`node dist/main.js`)

El script **`npm run start`** ejecutó **`node dist/main.js`**. Lo observado en la terminal fue la **salida en tiempo de ejecución** de los **`console.log`** del programa, no un informe del compilador.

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
  - Luke Patterson, 32
  - Jane Doe, 41
  - Alexandra Morton, 35
  - Bruce Willis, 39
```

| Línea en consola | Origen en el código | Qué comunica |
|------------------|---------------------|--------------|
| `  - Luke Patterson, 32` | Primera llamada a **`logUser`** desde **`users.forEach(logUser)`** | Primer **`User`** del array (aquí un **`Student`**: lleva **`occupation`**, no impresa). |
| `  - Jane Doe, 41` | Segunda llamada a **`logUser`** | Segundo **`User`** (**`Teacher`**: **`subject`** no impreso). |
| `  - Alexandra Morton, 35` | Tercera llamada | Otro **`Student`**. |
| `  - Bruce Willis, 39` | Cuarta llamada | Otro **`Teacher`**. |

Puntos a tener en cuenta:

- **`forEach`** recorre **`users`** en orden y, en cada paso, entrega **un** **`User`** a **`logUser`**. El número de líneas con guion coincide con la **longitud** del array (aquí, cuatro).
- En **`logUser`** solo se usan **`name`** y **`age`**, presentes en **`Student`** y en **`Teacher`**. Los campos **`occupation`** y **`subject`** no entran en el **`console.log`**, por eso no aparecen en consola.
- Los tipos (`User`, `Student`, `Teacher`) actúan en **compilación**; en **ejecución** no se imprimen: la salida sería análoga con el mismo flujo en JavaScript sin anotaciones.

---

## Guía por ficheros: `student.ts`, `teacher.ts`, `user.ts`, `main.ts`, `tsconfig.json` y `package.json`

| Fichero / parte | Rol en esta entrega |
|-----------------|---------------------|
| **`student.ts`** | Interfaz **`Student`** (misma forma que en el ejercicio 1). |
| **`teacher.ts`** | Interfaz **`Teacher`** del enunciado. |
| **`user.ts`** | Alias **`User = Student \| Teacher`**. |
| **`main.ts`** | Array **`users`**, **`logUser`** y **`forEach`**. |
| **`tsconfig.json`** | Opciones del compilador TypeScript (`strict`, **`NodeNext`**, **`dist/`**). |
| **`package.json`** | ESM, scripts **`typecheck`**, **`build`**, **`start`** y dependencia **`typescript`**. |

---

## Ficheros de este directorio

| Fichero         | Rol |
|-----------------|-----|
| `student.ts`    | Interfaz **`Student`**. |
| `teacher.ts`    | Interfaz **`Teacher`**. |
| `user.ts`       | Tipo **`User`** (unión). |
| `main.ts`       | Snippet tipado y ejecución de prueba. |
| `tsconfig.json` | Configuración TypeScript. |
| `package.json`  | Proyecto npm, ESM y TypeScript. |

Las carpetas **`dist/`** y **`node_modules/`** aparecen tras compilar o instalar; en el **`.gitignore`** del laboratorio constan como ignoradas.
