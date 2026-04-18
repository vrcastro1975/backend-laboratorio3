import type { User } from './user.js';
import { isStudent } from './guards.js';
import { logPerson } from './logPerson.js';

const users: User[] = [
  {
    name: 'Luke Patterson',
    age: 32,
    occupation: 'Internal auditor',
  },
  {
    name: 'Jane Doe',
    age: 41,
    subject: 'English',
  },
  {
    name: 'Alexandra Morton',
    age: 35,
    occupation: 'Conservation worker',
  },
  {
    name: 'Bruce Willis',
    age: 39,
    subject: 'Biology',
  },
];

const logUser = (user: User) => {
  let extraInfo: string;
  if (isStudent(user)) {
    extraInfo = user.occupation;
  } else {
    extraInfo = user.subject;
  }
  console.log(`  - ${user.name}, ${user.age}, ${extraInfo}`);
};

console.log('logUser:');
users.forEach(logUser);
console.log('logPerson (extra):');
users.forEach(logPerson);
