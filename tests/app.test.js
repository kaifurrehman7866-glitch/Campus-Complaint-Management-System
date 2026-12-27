import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createApp } from '../server/src/app.js';
import { openDatabase } from '../server/src/database/database.js';
import { initializeDatabase } from '../server/src/database/init.js';

process.env.JWT_SECRET = 'test-secret-at-least-32-characters-long';
process.env.ADMIN_EMAIL = 'admin@test.local';
process.env.ADMIN_PASSWORD = 'AdminTestPassword!42';
process.env.CLIENT_URL = 'http://127.0.0.1:5173';

async function setup() {
  const dbPath = path.resolve(process.cwd(), `.test-${process.pid}-${Math.random().toString(16).slice(2)}.sqlite`);
  const db = initializeDatabase(openDatabase(dbPath));
  const app = createApp({ db });
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}/api`;
  return { db, server, base, dbPath };
}

async function request(base, path, method='GET', body, cookie) {
  const headers = body ? {'Content-Type':'application/json'} : {};
  if (cookie) headers.Cookie = cookie;
  const response = await fetch(base + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await response.json();
  const setCookie = response.headers.get('set-cookie');
  return { response, data, cookie: setCookie?.split(';')[0] };
}

test('authentication, complaint workflow, restrictions, and filtering', async () => {
  const ctx = await setup();
  try {
    const studentEmail = `student-${Date.now()}@test.local`;
    const registered = await request(ctx.base, '/auth/register', 'POST', {
      fullName:'Test Student', email:studentEmail, password:'StudentPass!42'
    });
    assert.equal(registered.response.status, 201);
    assert.equal(registered.data.user.role, 'Student');

    const submitted = await request(ctx.base, '/complaints', 'POST', {
      title:'Broken classroom projector',
      category:'Electricity',
      location:'Science Block, Room 101',
      description:'The classroom projector does not turn on.'
    }, registered.cookie);
    assert.equal(submitted.response.status, 201);
    const complaintId = submitted.data.complaint.id;

    const own = await request(ctx.base, '/complaints/my', 'GET', undefined, registered.cookie);
    assert.equal(own.response.status, 200);
    assert.equal(own.data.complaints.length, 1);

    const details = await request(ctx.base, `/complaints/${complaintId}`, 'GET', undefined, registered.cookie);
    assert.equal(details.response.status, 200);
    assert.equal(details.data.complaint.status, 'Pending');

    const badLogin = await request(ctx.base, '/auth/login', 'POST', { email:studentEmail, password:'wrong-password' });
    assert.equal(badLogin.response.status, 401);

    const adminLogin = await request(ctx.base, '/auth/login', 'POST', {
      email:process.env.ADMIN_EMAIL, password:process.env.ADMIN_PASSWORD
    });
    assert.equal(adminLogin.response.status, 200);
    assert.equal(adminLogin.data.user.role, 'Administrator');

    const studentRestriction = await request(ctx.base, `/admin/complaints/${complaintId}/status`, 'PATCH', {
      status:'Resolved', remarks:'Issue fixed'
    }, registered.cookie);
    assert.equal(studentRestriction.response.status, 403);

    const updated = await request(ctx.base, `/admin/complaints/${complaintId}/status`, 'PATCH', {
      status:'Resolved', remarks:'Projector repaired'
    }, adminLogin.cookie);
    assert.equal(updated.response.status, 200);

    const filtered = await request(ctx.base, '/admin/complaints?status=Resolved&category=Electricity', 'GET', undefined, adminLogin.cookie);
    assert.equal(filtered.response.status, 200);
    assert.equal(filtered.data.complaints.length, 1);

    const stats = await request(ctx.base, '/admin/dashboard/stats', 'GET', undefined, adminLogin.cookie);
    assert.equal(stats.data.stats.resolved, 1);
  } finally {
    await new Promise(resolve => ctx.server.close(resolve));
    ctx.db.close();
    fs.rmSync(ctx.dbPath, { force:true });
  }
});
