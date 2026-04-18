# Ejercicio 4 (TypeScript) · Criterios de filtrado con `Partial<Student>`

**Qué pide el enunciado:** con la interfaz **`Student`** de los ejercicios anteriores, corregir los errores de TypeScript en **`filterStudentsBy`** para que el segundo argumento **`criteria`** permita pasar **solo** los campos necesarios (sin un **`Student`** completo), y resolver los errores subsiguientes al indexar **`criteria`** y al comparar con cada alumno del **`filter`**.

La estructura replica la de los **TypeScript 1–3** del laboratorio en lo esencial: **`student.ts`** (interfaz), **`main.ts`** (lógica y prueba), **`package.json`** y **`tsconfig.json`**. No se arrastran **`Teacher`**, **`User`** ni guardas de este directorio, porque el enunciado solo usa **`Student`**.

**Recordemos qué significan estos conceptos:**

- **`Partial<T>`:** tipo utilitario que pone **todas** las propiedades de **`T`** como opcionales. Sirve para criterios: se puede llamar con **`{ age: 35 }`**, **`{ occupation: 'English' }`**, varias claves a la vez, etc., sin construir un **`Student`** entero.

- **`Object.keys` e indexación:** en TypeScript, **`Object.keys(obj)`** se tipa habitualmente como **`string[]`**, lo que impide usar esas claves como **`keyof Student`** sin una **aserción** explícita o sin otro patrón (por ejemplo genéricos con **`keyof`**).

- **Corrección del callback del `filter`:** en el texto del enunciado el parámetro se llama **`user`** pero la comparación usa **`student`**; en la implementación se unificó el nombre del parámetro del **`filter`** con el del **`every`** para que la comparación sea coherente.

En detalle, con **`filterStudentsBy`** en **`main.ts`**:

```26:36:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 4/main.ts
const filterStudentsBy = (
  students: Student[],
  criteria: Partial<Student>,
): Student[] => {
  return students.filter((student) => {
    const criteriaKeys = Object.keys(criteria) as (keyof Student)[];
    return criteriaKeys.every((fieldName) => {
      return criteria[fieldName] === student[fieldName];
    });
  });
};
```

1. **`criteria: Partial<Student>`** sustituye a **`unknown`** y expresa que solo pueden figurar (opcionalmente) claves de **`Student`**.  
2. **`Object.keys(criteria) as (keyof Student)[]`** alinea las claves iteradas con **`keyof Student`**, de modo que **`criteria[fieldName]`** y **`student[fieldName]`** queden indexaciones válidas.  
3. El parámetro del **`filter`** se anotó como **`Student`** y se usó **`student[fieldName]`** en la igualdad.

La interfaz **`Student`** se mantuvo alineada con ejercicios previos:

```1:5:lemoncode-backend/Laboratorio 3. JS-TS/TypeScript/Ejercicio 4/student.ts
export interface Student {
  name: string;
  age: number;
  occupation: string;
}
```

---

## Paso 1 · Partir del enunciado

Se trasladaron el array **`students`**, **`filterStudentsBy`**, **`logStudent`** y la llamada de ejemplo con **`{ age: 35 }`** a **`main.ts`**, importando **`Student`** desde **`student.ts`**.

---

## Paso 2 · Tipar `criteria` y el interior del `filter`

Sustitución de **`unknown`** por **`Partial<Student>`**, corrección del nombre del parámetro en el **`filter`** y aserción sobre las claves devueltas por **`Object.keys`**, hasta dejar **`tsc`** sin errores.

---

## Paso 3 · `tsconfig.json` y `package.json`

Misma configuración que en los **TypeScript 1–3** del laboratorio: **`tsconfig.json`** con **`strict`**, **`NodeNext`**, salida en **`dist/`**; **`package.json`** con **`"type": "module"`** y scripts **`typecheck`**, **`build`**, **`start`**.

---

## Paso 4 · Comprobar y ejecutar

En esta entrega se dejó constancia de la verificación mediante la siguiente secuencia (desde el directorio del ejercicio):

### 1. `npm install`

Con **`npm install`** quedaron instaladas en **`node_modules/`** las dependencias declaradas en **`package.json`** (en este ejercicio, sobre todo el paquete **`typescript`**). Este paso no ejecuta el programa; solo prepara las herramientas.

### 2. `npm run typecheck` (`tsc --noEmit`)

El script **`npm run typecheck`** lanzó **`tsc --noEmit`** para revisar los **`.ts`** sin escribir **`dist/`**.

### 3. `npm run build` (`tsc`)

El script **`npm run build`** ejecutó **`tsc`** y **generó** JavaScript en **`dist/`**.

### 4. `npm run start` (`node dist/main.js`)

El script **`npm run start`** ejecutó **`node dist/main.js`**. Lo observado en la terminal fue la salida de los **`console.log`**.

Secuencia registrada:

```bash
npm install
npm run typecheck
npm run build
npm run start
```

### Salida obtenida y su significado

Tras la ejecución, la cabecera **`Students of age 35:`** precede a las líneas generadas por **`logStudent`** sobre el resultado de **`filterStudentsBy(students, { age: 35 })`**. Con los datos de ejemplo, solo **Alexandra Morton** tiene edad 35, de ahí una única línea con nombre y ocupación.

---

## Guía por ficheros: `student.ts`, `main.ts`, `tsconfig.json` y `package.json`

| Fichero / parte | Rol en esta entrega |
|-----------------|---------------------|
| **`student.ts`** | Interfaz **`Student`**. |
| **`main.ts`** | Datos, **`filterStudentsBy`**, **`logStudent`** y prueba con **`{ age: 35 }`**. |
| **`tsconfig.json`** | Opciones del compilador TypeScript (`strict`, **`NodeNext`**, **`dist/`**). |
| **`package.json`** | ESM, scripts **`typecheck`**, **`build`**, **`start`** y dependencia **`typescript`**. |

---

## Ficheros de este directorio

| Fichero         | Rol |
|-----------------|-----|
| `student.ts`    | Interfaz **`Student`**. |
| `main.ts`       | Filtrado por criterios parciales y salida por consola. |
| `tsconfig.json` | Configuración TypeScript. |
| `package.json`  | Proyecto npm, ESM y TypeScript. |

Las carpetas **`dist/`** y **`node_modules/`** aparecen tras compilar o instalar; en el **`.gitignore`** del laboratorio constan como ignoradas.
