# Ejercicio 3 (TypeScript) · `logUser`, guardas de tipo y `logPerson` (extra)

**Qué pide el enunciado:** a partir del resultado del **ejercicio 2**, sustituir **`logUser`** por la versión que el enunciado muestra (con **`extraInfo`** a partir de **`occupation`** o **`subject`**) y **añadir guardas** para que el compilador acepte el acceso a propiedades propias de cada rama de **`User`**. **Extra:** definir **`isStudent`** e **`isTeacher`** como funciones con **predicado de tipo** (`user is Student` / `user is Teacher`), usando el operador **`in`**, e integrarlas en **`logPerson`** con **tipado explícito** en argumentos y valor de retorno (`void`).

La estructura replica la del **ejercicio 2** en el mismo laboratorio (**`student.ts`**, **`teacher.ts`**, **`user.ts`**, **`main.ts`**, **`package.json`**, **`tsconfig.json`**) y añade **`guards.ts`** y **`logPerson.ts`** para separar guardas y el listado del extra.

**Recordemos qué significan estos conceptos:**

- **Narrowing (estrechamiento de tipos):** tras una condición que TypeScript entiende como **guarda**, el tipo de **`user`** se reduce a **`Student`** o **`Teacher`** dentro del bloque correspondiente.

- **Predicado `is`:** firmas del estilo **`(user: User): user is Student`** indican al compilador que, si la función devuelve **`true`**, **`user`** puede tratarse como **`Student`** en ese bloque.

- **Operador `in`:** comprobación en tiempo de ejecución de si un objeto tiene una clave; aquí discrimina entre objetos con **`occupation`** (alumnos) y con **`subject`** (profesores), alineado con las interfaces del ejercicio 2.

En detalle, con **`guards.ts`**:

```5:11:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 3/guards.ts
export function isStudent(user: User): user is Student {
  return 'occupation' in user;
}

export function isTeacher(user: User): user is Teacher {
  return 'subject' in user;
}
```

En el enunciado, la condición aparece como **`if (user.occupation)`**; sobre el tipo **`User`** eso **no** compila sin **narrowing** (estrechamiento de tipos) previo, porque **`Teacher`** no declara **`occupation`**. En **`main.ts`**, la rama equivalente quedó expresada con **`if (isStudent(user))`**, de modo que dentro del **`if`** **`user`** es **`Student`** y **`user.occupation`** es legal; en el **`else`**, **`user`** queda como **`Teacher`** y se usa **`user.subject`**.

```28:36:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 3/main.ts
const logUser = (user: User) => {
  let extraInfo: string;
  if (isStudent(user)) {
    extraInfo = user.occupation;
  } else {
    extraInfo = user.subject;
  }
  console.log(`  - ${user.name}, ${user.age}, ${extraInfo}`);
};
```

**`logPerson`** (extra) reutiliza **`isStudent`** e **`isTeacher`**, firma **`(user: User): void`** y ramas **`if` / `else if`** antes del **`console.log`**:

```4:13:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 3/logPerson.ts
export function logPerson(user: User): void {
  let extraInfo: string;
  if (isStudent(user)) {
    extraInfo = user.occupation;
  } else if (isTeacher(user)) {
    extraInfo = user.subject;
  } else {
    throw new Error('Tipo de usuario no reconocido');
  }
  console.log(`  - ${user.name}, ${user.age}, ${extraInfo}`);
}
```

La rama final con **`throw`** cubre el caso residual por exhaustividad; con la unión **`Student | Teacher`** actual no debería alcanzarse en datos coherentes.

---

## Paso 1 · Partir del ejercicio 2

Se copiaron **`Student`**, **`Teacher`**, **`User`** y el array **`users`** del ejercicio 2. Sustitución de **`logUser`** por la firma **`(user: User) => { ... }`** del enunciado y ajuste de las condiciones para que el compilador acepte **`occupation`** y **`subject`**.

---

## Paso 2 · Guardas en `logUser`

En **`main.ts`**, **`isStudent(user)`** actúa como guarda antes de leer **`occupation`**; el **`else`** corresponde a la rama **`Teacher`** con **`subject`**.

---

## Paso 3 · Extra: `isStudent`, `isTeacher` y `logPerson`

Las guardas con predicado **`is`** viven en **`guards.ts`**. **`logPerson.ts`** exporta **`logPerson`** con tipado completo y usa **`isStudent`** e **`isTeacher`**. **`main.ts`** importa **`logPerson`** y, tras el listado con **`logUser`**, ejecuta un segundo bloque con **`users.forEach(logPerson)`** para dejar constancia del extra (la salida duplicada es intencionada a efectos de demostración).

---

## Paso 4 · `tsconfig.json` y `package.json`

Misma configuración que en los **ejercicios 1 y 2 TypeScript** del laboratorio: **`tsconfig.json`** con **`strict`**, **`NodeNext`**, salida en **`dist/`**; **`package.json`** con **`"type": "module"`** y scripts **`typecheck`**, **`build`**, **`start`**.

---

## Paso 5 · Comprobar y ejecutar

En esta entrega se dejó constancia de la verificación mediante la siguiente secuencia (desde el directorio del ejercicio):

### 1. `npm install`

Con **`npm install`** quedaron instaladas en **`node_modules/`** las dependencias declaradas en **`package.json`** (en este ejercicio, sobre todo el paquete **`typescript`**). Este paso no ejecuta el programa; solo prepara las herramientas. Si **`package.json`** no había cambiado respecto a una instalación previa, el gestor pudo mostrar el estado “up to date”.

### 2. `npm run typecheck` (`tsc --noEmit`)

El script **`npm run typecheck`** lanzó **`tsc --noEmit`**, de forma que el compilador TypeScript **revisó** los ficheros **`.ts`**. Cualquier incoherencia de tipos habría aparecido aquí como **error** en consola. La opción **`--noEmit`** implica que **no** se escribe la carpeta **`dist/`**: únicamente comprobación de tipos.

### 3. `npm run build` (`tsc`)

El script **`npm run build`** ejecutó **`tsc`** y **generó** JavaScript en **`dist/`**, según **`tsconfig.json`**.

### 4. `npm run start` (`node dist/main.js`)

El script **`npm run start`** ejecutó **`node dist/main.js`**. Lo observado en la terminal fue la **salida en tiempo de ejecución** de los **`console.log`**.

La secuencia empleada en la práctica (instalación inicial o tras cambios en dependencias) quedó registrada así:

```bash
npm install
npm run typecheck
npm run build
npm run start
```

### Salida obtenida y su significado

Al ejecutar **`npm run start`**, delante del bloque del programa pudieron aparecer líneas propias de **npm**. El programa escribió dos secciones: una bajo la etiqueta **`logUser:`** y otra bajo **`logPerson (extra):`**. En cada sección figuran **cuatro** líneas con el mismo formato `` `  - nombre, edad, dato extra` ``: el dato extra es **`occupation`** para alumnos y **`subject`** para profesores. La duplicación refleja que **`logUser`** y **`logPerson`** aplican la misma lógica de negocio con distinta factorización del código (obligatorio vs. extra).

---

## Guía por ficheros: `student.ts`, `teacher.ts`, `user.ts`, `guards.ts`, `logPerson.ts`, `main.ts`, `tsconfig.json` y `package.json`

| Fichero / parte | Rol en esta entrega |
|-----------------|---------------------|
| **`student.ts`** | Interfaz **`Student`**. |
| **`teacher.ts`** | Interfaz **`Teacher`**. |
| **`user.ts`** | Tipo **`User = Student \| Teacher`**. |
| **`guards.ts`** | **`isStudent`** e **`isTeacher`** con predicado **`is`**, implementación con **`in`**. |
| **`logPerson.ts`** | **`logPerson(user: User): void`** del extra, usando ambas guardas. |
| **`main.ts`** | Datos **`users`**, **`logUser`** con guarda, demostración del extra con **`forEach(logPerson)`**. |
| **`tsconfig.json`** | Opciones del compilador TypeScript (`strict`, **`NodeNext`**, **`dist/`**). |
| **`package.json`** | ESM, scripts **`typecheck`**, **`build`**, **`start`** y dependencia **`typescript`**. |

---

## Ficheros de este directorio

| Fichero         | Rol |
|-----------------|-----|
| `student.ts`    | Interfaz **`Student`**. |
| `teacher.ts`    | Interfaz **`Teacher`**. |
| `user.ts`       | Tipo **`User`**. |
| `guards.ts`     | Guardas **`isStudent`** / **`isTeacher`**. |
| `logPerson.ts`  | Función **`logPerson`** (extra). |
| `main.ts`       | **`logUser`**, prueba en consola. |
| `tsconfig.json` | Configuración TypeScript. |
| `package.json`  | Proyecto npm, ESM y TypeScript. |

Las carpetas **`dist/`** y **`node_modules/`** aparecen tras compilar o instalar; en el **`.gitignore`** del laboratorio constan como ignoradas.
