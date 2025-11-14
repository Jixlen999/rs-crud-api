export type User = {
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

export type PostUserInput = Omit<User, 'id'>;

export type PutUserInput = Partial<Omit<User, 'id'>>;
