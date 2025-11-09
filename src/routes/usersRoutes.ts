import { IncomingMessage, ServerResponse } from 'http';

export const usersRoutes = (req: IncomingMessage, res: ServerResponse) => {
  const { url, method } = req;

  res.setHeader('Content-Type', 'application/json');

  if (url === '/api/users' && method === 'GET') {
    res.write('hello from get users');
  }

  //   res.statusCode = 404;
  //   res.end(JSON.stringify({ message: 'Not found' }));
};
