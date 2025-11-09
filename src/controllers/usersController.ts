import { v4 as uuidv4 } from 'uuid';
import { type PostUserInput, type PutUserInput, type User } from '../types';

let users: User[] = [
  {
    id: uuidv4(),
    username: 'anna',
    age: 6,
    hobbies: ['dolls', 'painting', 'sleep'],
  },
  {
    id: uuidv4(),
    username: 'vika',
    age: 26,
    hobbies: ['crochet', 'games'],
  },
  {
    id: uuidv4(),
    username: 'nikita',
    age: 26,
    hobbies: ['pc', 'dogs', 'sport'],
  },
];

export const usersController = {
  getAll: () => users,

  getUserById: (id: string) => users.find((user) => user.id === id),

  createUser: ({ username, age, hobbies }: PostUserInput) => {
    const user: User = {
      id: uuidv4(),
      username,
      age,
      hobbies,
    };

    users.push(user);

    return user;
  },

  updateUser: (id: string, fields: PutUserInput) => {
    let updatedUser: User | null = null;

    users = users.map((user) => {
      if (user.id === id) {
        updatedUser = { ...user, ...fields };
        return updatedUser;
      }
      return user;
    });

    return updatedUser;
  },

  deleteUser: (id: string) => {
    const userIndex = users.findIndex((user) => user.id === id);

    users.splice(userIndex, 1);

    return userIndex;
  },
};
