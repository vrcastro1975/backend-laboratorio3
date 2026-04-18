import type { User } from './user.js';
import { isStudent, isTeacher } from './guards.js';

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
