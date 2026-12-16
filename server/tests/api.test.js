import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../index.js';
import pool from '../src/config/database.js';

test.after(async () => {
  await pool.end();
});

test('Fase 0: 404 menghasilkan format response terstandarisasi', async () => {
  const response = await request(app).get('/api/v1/tidak-ada');
  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(typeof response.body.message, 'string');
  assert.equal(response.body.data, null);
});

test('Fase 0: GET /api/v1/health aktif dan terhubung ke database', async () => {
  const response = await request(app).get('/api/v1/health');
  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.status, 'healthy');
});

test('Fase 1: GET /api/v1/edukasi dan caching X-Cache', async () => {
  const first = await request(app).get('/api/v1/edukasi');
  assert.equal(first.status, 200);
  assert.equal(first.body.success, true);
  assert.ok(first.body.data.items.length >= 5);

  const second = await request(app).get('/api/v1/edukasi');
  assert.equal(second.status, 200);
  assert.equal(second.headers['x-cache'], 'HIT');
});

test('Fase 1: GET /api/v1/edukasi/mustahik mengembalikan 8 golongan mustahik', async () => {
  const response = await request(app).get('/api/v1/edukasi/mustahik');
  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.items.length, 8);
  assert.ok(response.body.data.dalil_utama.arab);
});

test('Fase 1: GET /api/v1/edukasi/:slug mengembalikan detail atau 404', async () => {
  const ok = await request(app).get('/api/v1/edukasi/pengertian-dan-kedudukan-zakat');
  assert.equal(ok.status, 200);
  assert.equal(ok.body.data.slug, 'pengertian-dan-kedudukan-zakat');

  const missing = await request(app).get('/api/v1/edukasi/slug-tidak-ada');
  assert.equal(missing.status, 404);
});

test('Fase 2: GET /api/v1/panduan, /niat, dan /doa', async () => {
  const all = await request(app).get('/api/v1/panduan');
  assert.equal(all.status, 200);
  assert.equal(all.body.data.grouped.tata_cara.length, 4);

  const niat = await request(app).get('/api/v1/panduan/niat');
  assert.equal(niat.status, 200);
  assert.ok(niat.body.data.items.length >= 5);

  const doa = await request(app).get('/api/v1/panduan/doa');
  assert.equal(doa.status, 200);
  assert.ok(doa.body.data.items.length >= 3);
});

test('Fase 3: GET /api/v1/kalkulator/nisab & POST /api/v1/kalkulator/hitung', async () => {
  const nisab = await request(app).get('/api/v1/kalkulator/nisab');
  assert.equal(nisab.status, 200);
  assert.equal(nisab.body.data.emas.nilai_satuan, 85);
  assert.equal(nisab.body.data.beras.nilai_satuan, 2.5);

  const penghasilan = await request(app)
    .post('/api/v1/kalkulator/hitung')
    .send({ jenis: 'penghasilan', pendapatan: 12000000, pengeluaran: 0 });
  assert.equal(penghasilan.status, 200);
  assert.equal(penghasilan.body.data.wajibZakat, true);
  assert.equal(penghasilan.body.data.nominalZakat, 300000);

  const maal = await request(app)
    .post('/api/v1/kalkulator/hitung')
    .send({ jenis: 'maal', aset: 150000000, hutang: 10000000, haulTerpenuhi: true });
  assert.equal(maal.status, 200);
  assert.equal(maal.body.data.wajibZakat, true);
  assert.equal(maal.body.data.nominalZakat, 3500000);

  const fitrah = await request(app)
    .post('/api/v1/kalkulator/hitung')
    .send({ jenis: 'fitrah', jumlahJiwa: 4, hargaBeras: 15000 });
  assert.equal(fitrah.status, 200);
  assert.equal(fitrah.body.data.nominalZakat, 150000);

  const invalid = await request(app)
    .post('/api/v1/kalkulator/hitung')
    .send({ jenis: 'tidak_valid' });
  assert.equal(invalid.status, 400);
  assert.equal(invalid.body.success, false);
});

test('Fase 4: GET /api/v1/faq, /kategori, /search, dan /rujukan', async () => {
  const faq = await request(app).get('/api/v1/faq');
  assert.equal(faq.status, 200);
  assert.ok(faq.body.data.items.length >= 20);

  const kategori = await request(app).get('/api/v1/faq/kategori');
  assert.equal(kategori.status, 200);
  assert.ok(kategori.body.data.items.length >= 4);

  const search = await request(app).get('/api/v1/faq/search?q=kripto');
  assert.equal(search.status, 200);
  assert.ok(search.body.data.items.length >= 1);

  const rujukan = await request(app).get('/api/v1/faq/rujukan');
  assert.equal(rujukan.status, 200);
  assert.ok(rujukan.body.data.items.length >= 6);
});

test('Fase 5: Security headers (Helmet, Rate Limit) & OpenAPI docs', async () => {
  const docs = await request(app).get('/api/v1/docs');
  assert.equal(docs.status, 200);
  assert.equal(docs.body.openapi, '3.0.3');
  assert.ok(docs.headers['x-content-type-options']);
  assert.ok(docs.headers['ratelimit']);
});

test('Auth & Profile: login, get/update profile, dan logout', async () => {
  const unauth = await request(app).get('/api/v1/profile');
  assert.equal(unauth.status, 401);

  const loginRes = await request(app)
    .post('/api/v1/auth/login')
    .send({ email: 'zahra@sakinahzakat.id', password: 'Password123!' });
  assert.equal(loginRes.status, 200);
  assert.equal(loginRes.body.success, true);
  assert.ok(loginRes.body.data.token);

  const token = loginRes.body.data.token;

  const profileRes = await request(app)
    .get('/api/v1/profile')
    .set('Authorization', `Bearer ${token}`);
  assert.equal(profileRes.status, 200);
  assert.equal(profileRes.body.data.email, 'zahra@sakinahzakat.id');

  const updateRes = await request(app)
    .put('/api/v1/profile')
    .set('Authorization', `Bearer ${token}`)
    .send({
      nama_lengkap: 'Nur Fazriah Azzahra',
      username: 'Zahra',
      kota: 'Jakarta Selatan',
      preferensi_zakat: 'penghasilan',
    });
  assert.equal(updateRes.status, 200);
  assert.equal(updateRes.body.data.kota, 'Jakarta Selatan');

  const logoutRes = await request(app).post('/api/v1/auth/logout');
  assert.equal(logoutRes.status, 200);
  assert.equal(logoutRes.body.data.loggedOut, true);
});
