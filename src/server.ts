import * as http from 'http';
import * as dotenv from 'dotenv';

import { usersRoutes } from './routes/usersRoutes.ts';

dotenv.config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  if (req.url?.startsWith('/api/users')) {
    usersRoutes(req, res);
  } else {
    res.statusCode = 404;
    return res.end(JSON.stringify({ message: 'Not found' }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is listening at port http://localhost:${PORT}`);
});
