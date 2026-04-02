// Este arquivo define a camada de abstração de banco de dados.
// Pode ser substituído por Prisma, Supabase, MongoDB etc.

import { User } from "./types";

const users: User[] = [];

export const db = {
  getUserByEmail(email: string): User | undefined {
    return users.find((user) => user.email === email);
  },
  createUser(user: User): User {
    users.push(user);
    return user;
  },
  listUsers(): User[] {
    return [...users];
  },
};
