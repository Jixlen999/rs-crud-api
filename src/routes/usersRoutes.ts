import { IncomingMessage, ServerResponse } from 'http';
import { validate } from 'uuid';

import { usersController } from '../controllers/usersController.ts';
import { getRequestBody } from '../utils/getRequestBody.ts';
import { type PostUserInput } from '../types.ts';

export const usersRoutes = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const { url, method } = req;
  const parts = url?.split('/');
  const userId = parts?.[3]; // userId

  res.setHeader('Content-Type', 'application/json');

  // GET api/users
  if (url === '/api/users' && method === 'GET') {
    res.statusCode = 200;
    return res.end(JSON.stringify(usersController.getAll()));
  }

  // GET api/users/{userId}
  if (
    parts?.[1] === 'api' &&
    parts[2] === 'users' &&
    userId &&
    method === 'GET'
  ) {
    if (!validate(userId)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ message: `Invalid userId: ${userId}` }));
    }

    const user = usersController.getUserById(userId);

    if (!user) {
      res.statusCode = 404;
      return res.end(
        JSON.stringify({ message: `User with id ${userId} doesn't exist` }),
      );
    }

    res.statusCode = 200;
    return res.end(JSON.stringify(user));
  }

  // POST api/users
  if (url === '/api/users' && method === 'POST') {
    try {
      const { username, age, hobbies } = (await getRequestBody(
        req,
      )) as PostUserInput;

      if (
        !username ||
        typeof username !== 'string' ||
        !age ||
        typeof age !== 'number' ||
        !hobbies ||
        !Array.isArray(hobbies) ||
        !hobbies.every((hobby) => typeof hobby === 'string')
      ) {
        res.statusCode = 400;
        return res.end(
          JSON.stringify({
            message:
              'Invalid input. Not all required fields provided or their types are incorrect',
          }),
        );
      }

      const user = usersController.createUser({ username, age, hobbies });

      res.statusCode = 201;
      return res.end(JSON.stringify(user));
    } catch (error) {
      res.statusCode = 500;
      return res.end(JSON.stringify({ message: 'Server error' }));
    }
  }

  // DELETE api/users/{userId}
  if (
    parts?.[1] === 'api' &&
    parts[2] === 'users' &&
    userId &&
    method === 'DELETE'
  ) {
    if (!validate(userId)) {
      res.statusCode = 400;
      return res.end(JSON.stringify({ message: `Invalid userId: ${userId}` }));
    }
    const userIndex = usersController.deleteUser(userId);

    if (userIndex === -1) {
      res.statusCode = 404;
      return res.end(
        JSON.stringify({ message: `User with id ${userId} doesn't exist` }),
      );
    }

    res.statusCode = 204;
    return res.end(JSON.stringify({ message: 'User deleted succesfully' }));
  }

  res.statusCode = 404;
  return res.end(JSON.stringify({ message: 'Not found' }));
};
