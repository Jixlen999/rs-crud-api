import { IncomingMessage, ServerResponse } from 'http';
import { validate } from 'uuid';

import { usersController } from '../controllers/usersController.ts';

export const usersRoutes = (req: IncomingMessage, res: ServerResponse) => {
  const { url, method } = req;
  const parts = url?.split('/');
  const userId = parts?.[3]; // userId

  res.setHeader('Content-Type', 'application/json');

  if (url === '/api/users' && method === 'GET') {
    res.statusCode = 200;
    return res.end(JSON.stringify(usersController.getAll()));
  }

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

  res.statusCode = 404;
  return res.end(JSON.stringify({ message: 'Not found' }));
};
