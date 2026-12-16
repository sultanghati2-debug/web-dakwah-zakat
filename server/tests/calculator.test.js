import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateZakatPenghasilan,
  calculateZakatMaal,
  calculateZakatFitrah,
} from '../src/services/ZakatCalculatorService.js';

const HARGA_EMAS = 1400000; // Nisab tahunan = 119.000.000, bulanan = 9.916.667
const NISAB_TAHUNAN = 85 * HARGA_EMAS;
const NISAB_BULANAN = Math.round(NISAB_TAHUNAN / 12);
const HARGA_BERAS = 15000; // Fitrah per jiwa = 37.500

test('Zakat Penghasilan: tepat di batas nisab -> Wajib Zakat (integer presisi)', () => {
  const res = calculateZakatPenghasilan(NISAB_BULANAN, 0, HARGA_EMAS);
  assert.equal(res.wajibZakat, true);
  assert.equal(res.status, 'Wajib Zakat');
  assert.equal(res.nisabBulanan, 9916667);
  assert.equal(res.nominalZakat, Math.round(9916667 * 0.025));
  assert.equal(Number.isInteger(res.nominalZakat), true);
});

test('Zakat Penghasilan: Rp 1 di bawah nisab -> Belum Wajib Zakat', () => {
  const res = calculateZakatPenghasilan(NISAB_BULANAN - 1, 0, HARGA_EMAS);
  assert.equal(res.wajibZakat, false);
  assert.equal(res.status, 'Belum Wajib Zakat');
  assert.equal(res.nominalZakat, 0);
});

test('Zakat Penghasilan: di atas nisab dengan pengeluaran (metode neto)', () => {
  const res = calculateZakatPenghasilan(15000000, 3000000, HARGA_EMAS);
  assert.equal(res.penghasilanBersih, 12000000);
  assert.equal(res.wajibZakat, true);
  assert.equal(res.nominalZakat, 300000);
  assert.equal(res.nominalZakatTahunan, 3600000);
});

test('Zakat Penghasilan: pengeluaran membuat neto turun di bawah nisab', () => {
  const res = calculateZakatPenghasilan(11000000, 2000000, HARGA_EMAS);
  assert.equal(res.penghasilanBersih, 9000000);
  assert.equal(res.wajibZakat, false);
  assert.equal(res.nominalZakat, 0);
});

test('Zakat Maal: tepat di batas nisab 85 gr emas & haul terpenuhi -> Wajib Zakat', () => {
  const res = calculateZakatMaal(NISAB_TAHUNAN, 0, true, HARGA_EMAS);
  assert.equal(res.nisabMaal, 119000000);
  assert.equal(res.mencapaiNisab, true);
  assert.equal(res.wajibZakat, true);
  assert.equal(res.nominalZakat, 2975000);
  assert.equal(Number.isInteger(res.nominalZakat), true);
});

test('Zakat Maal: Rp 1 di bawah nisab -> Belum Wajib Zakat', () => {
  const res = calculateZakatMaal(NISAB_TAHUNAN - 1, 0, true, HARGA_EMAS);
  assert.equal(res.mencapaiNisab, false);
  assert.equal(res.wajibZakat, false);
  assert.equal(res.nominalZakat, 0);
});

test('Zakat Maal: mencapai nisab tetapi belum haul -> Belum Wajib Zakat', () => {
  const res = calculateZakatMaal(200000000, 0, false, HARGA_EMAS);
  assert.equal(res.mencapaiNisab, true);
  assert.equal(res.wajibZakat, false);
  assert.equal(res.nominalZakat, 0);
});

test('Zakat Maal: aset dikurangi hutang jatuh tempo tetap di atas nisab', () => {
  const res = calculateZakatMaal(160000000, 20000000, true, HARGA_EMAS);
  assert.equal(res.hartaBersih, 140000000);
  assert.equal(res.wajibZakat, true);
  assert.equal(res.nominalZakat, 3500000);
});

test('Zakat Fitrah: 1 jiwa & 4 jiwa dengan harga beras Rp 15.000/kg', () => {
  const satu = calculateZakatFitrah(1, HARGA_BERAS);
  assert.equal(satu.wajibZakat, true);
  assert.equal(satu.nominalPerJiwa, 37500);
  assert.equal(satu.nominalZakat, 37500);
  assert.equal(satu.totalBerasKg, 2.5);
  assert.equal(satu.totalBerasLiter, 3.5);

  const empat = calculateZakatFitrah(4, HARGA_BERAS);
  assert.equal(empat.nominalZakat, 150000);
  assert.equal(empat.totalBerasKg, 10);
  assert.equal(empat.totalBerasLiter, 14);
});

test('Presisi floating-point: nilai ganjil tidak menghasilkan pecahan desimal', () => {
  const res = calculateZakatPenghasilan(12345679, 0, HARGA_EMAS);
  assert.equal(Number.isInteger(res.nominalZakat), true);
  assert.equal(res.nominalZakat, Math.round(12345679 * 0.025));

  const fitrahGanjil = calculateZakatFitrah(3, 14333);
  assert.equal(Number.isInteger(fitrahGanjil.nominalPerJiwa), true);
  assert.equal(Number.isInteger(fitrahGanjil.nominalZakat), true);
});
