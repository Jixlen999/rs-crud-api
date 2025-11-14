import * as request from 'supertest';
import * as http from 'http';
import { server } from '../server';

describe('Simple CRUD api', () => {
  let userId = '';
  const newUser = {
    username: 'Victoria',
    age: 26,
    hobbies: ['crochet', 'coding'],
  };

  let app: http.Server;

  beforeAll(() => {
    app = server.listen(4000);
  });

  afterAll((done) => {
    app.close(done);
  });

  test('GET /api/users returns empty array', async () => {
    const res = await request(app).get('/api/users');

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test('POST /api/users creates new user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send(newUser)
      .set('Accept', 'application/json');

    userId = res.body.id;

    expect(res.status).toBe(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.username).toBe(newUser.username);
    expect(res.body.age).toBe(newUser.age);
    expect(JSON.stringify(res.body.hobbies)).toBe(
      JSON.stringify(newUser.hobbies),
    );
  });

  test('GET /api/users/{id} returns created user', async () => {
    const res = await request(app).get(`/api/users/${userId}`);

    expect(res.status).toBe(200);
    expect(JSON.stringify(res.body)).toBe(
      JSON.stringify({ id: userId, ...newUser }),
    );
  });

  test('GET /api/users/{id} returns error if user does not exist', async () => {
    const res = await request(app).get(
      `/api/users/9c4ed957-44b9-43b1-a112-53721fa52fae`,
    );

    expect(res.status).toBe(404);
    expect(res.body.message).toBe(
      "User with id 9c4ed957-44b9-43b1-a112-53721fa52fae doesn't exist",
    );
  });

  test('GET /api/users/{id} returns error if id is invalid (not uuid)', async () => {
    const res = await request(app).get('/api/users/9212');

    expect(res.status).toBe(400);
    expect(res.body.message).toBe('Invalid userId: 9212');
  });
});
