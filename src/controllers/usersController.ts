import { v4 as uuidv4 } from 'uuid';

type User = {
  /**
   *  Unique identifier (string, uuid) generated on server side
   */
  id: string;
  /**
   *  User's name (string, required)
   */
  username: string;
  /**
   *  User's age (number, required)
   */
  age: number;
  /**
   * User's hobbies (array of strings or empty array, required)
   */
  hobbies: string[];
};

const users: User[] = [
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
    id: '2',
    username: 'nikita',
    age: 26,
    hobbies: ['pc', 'dogs', 'sport'],
  },
];

export const usersController = {
  getAll: () => users,
  getUserById: (id: string) => users.find((user) => user.id === id),
};
