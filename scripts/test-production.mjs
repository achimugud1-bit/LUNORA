import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const temp = await mkdtemp(join(tmpdir(), 'lunora-production-'));
const port = process.env.TEST_PORT || '3197';
const env = { ...process.env, NODE_ENV: 'production', JWT_SECRET: randomBytes(48).toString('hex'),
  DB_PATH: join(temp, 'test.db'), TEST_DB_PATH: join(temp, 'test.db'), UPLOAD_DIR: join(temp, 'uploads'),
  ADMIN_EMAIL: '', ADMIN_SETUP_KEY: '', PAYMENT_PROVIDER: 'demo', AUTO_MIGRATE: 'true',
  AUTO_SEED: 'true', SERVE_STATIC: 'true', PORT: port, AUTH_RATE_LIMIT: '10000',
  BASE_URL: `http://127.0.0.1:${port}` };
const server = spawn(process.execPath, ['backend/server.js'], { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] });
let logs = '';
server.stdout.on('data', chunk => { logs += chunk; });
server.stderr.on('data', chunk => { logs += chunk; });
try {
  let ready = false;
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw new Error(logs);
    try { ready = (await fetch(`${env.BASE_URL}/api/health`)).ok; } catch {}
    if (ready) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  if (!ready) throw new Error(`Server did not start: ${logs}`);
  for (const page of ['/', '/shop.html', '/product.html', '/checkout.html', '/lookbook.html', '/order-success.html', '/account.html', '/admin.html']) {
    if (!(await fetch(`${env.BASE_URL}${page}`)).ok) throw new Error(`Page failed: ${page}`);
  }
  console.log('All eight production HTML pages returned HTTP 200.');
  const tests = spawn(process.execPath, ['--test', 'backend/tests/api.test.mjs'], { cwd: root, env, stdio: 'inherit' });
  const [code] = await once(tests, 'exit');
  process.exitCode = code ?? 1;
} finally {
  server.kill('SIGTERM');
  await once(server, 'exit');
  await rm(temp, { recursive: true, force: true });
}
