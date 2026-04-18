import type { Student } from './student.js';
import type { Teacher } from './teacher.js';
import type { User } from './user.js';

export function isStudent(user: User): user is Student {
  return 'occupation' in user;
}

export function isTeacher(user: User): user is Teacher {
  return 'subject' in user;
}
