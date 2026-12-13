import { test, after } from 'node:test';
import assert from 'node:assert';
import http from 'node:http';
import { createTestSchema } from '../test/db.mjs';

const { url, drop } = await createTestSchema();
process.env.DATABASE_URL = url;
delete process.env.GEMINI_API_KEY;

const { initDb, pool } = await import('./db/database.js');
const app = (await import('./app.js')).default;

after(async () => {
  await pool.end();
  await drop();
});

test('R2: repeated failed sign-ins from one client are answered with 429', async () => {
  await initDb();
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, resolve));
  const port = server.address().port;

  const statuses = [];
  for (let i = 0; i < 12; i++) {
    const res = await fetch(`http://localhost:${port}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'nobody@example.com', password: 'wrong-password' })
    });
    statuses.push(res.status);
  }

  await new Promise((resolve) => server.close(resolve));
  assert.ok(statuses.includes(429), `no 429 in ${statuses.join(',')}`);
});
