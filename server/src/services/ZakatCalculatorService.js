export const NISAB_EMAS_GRAM = 85;
export const KADAR_ZAKAT = 0.025;
export const FITRAH_BERAS_KG = 2.5;
export const FITRAH_BERAS_LITER = 3.5;
export const DEFAULT_HARGA_EMAS = 1400000;
export const DEFAULT_HARGA_BERAS = 15000;

function toNonNegativeNumber(value, fallback = 0) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return fallback;
  return parsed;
}

/**
 * Pure function: Zakat Penghasilan (Profesi)
 * Standar Fatwa MUI No. 3/2003 & BAZNAS:
 * - Nisab bulanan = (85 gram emas * hargaEmas) / 12
 * - Wajib zakat jika penghasilan bersih >= nisab bulanan
 * - Kadar = 2.5% dibulatkan integer Rupiah penuh (Math.round)
 */
export function calculateZakatPenghasilan(
  pendapatan,
  pengeluaran = 0,
  hargaEmas = DEFAULT_HARGA_EMAS
) {
  const totalPendapatan = Math.round(toNonNegativeNumber(pendapatan, 0));
  const totalPengeluaran = Math.round(toNonNegativeNumber(pengeluaran, 0));
  const acuanHargaEmas = Math.round(toNonNegativeNumber(hargaEmas, DEFAULT_HARGA_EMAS));

  const nisabTahunan = Math.round(NISAB_EMAS_GRAM * acuanHargaEmas);
  const nisabBulanan = Math.round(nisabTahunan / 12);
  const penghasilanBersih = Math.max(0, totalPendapatan - totalPengeluaran);
  const wajibZakat = nisabBulanan > 0 && penghasilanBersih >= nisabBulanan;
  const nominalZakat = wajibZakat ? Math.round(penghasilanBersih * KADAR_ZAKAT) : 0;
  const nominalZakatTahunan = wajibZakat ? Math.round(penghasilanBersih * 12 * KADAR_ZAKAT) : 0;
  const persentaseNisab =
    nisabBulanan > 0 ? Math.min(100, Math.round((penghasilanBersih / nisabBulanan) * 100)) : 0;

  return {
    jenis: 'penghasilan',
    pendapatan: totalPendapatan,
    pengeluaran: totalPengeluaran,
    penghasilanBersih,
    hargaEmasPerGram: acuanHargaEmas,
    nisabTahunan,
    nisabBulanan,
    kadarPersen: 2.5,
    wajibZakat,
    status: wajibZakat ? 'Wajib Zakat' : 'Belum Wajib Zakat',
    nominalZakat,
    nominalZakatTahunan,
    selisihNisab: penghasilanBersih - nisabBulanan,
    persentaseNisab,
    keterangan: wajibZakat
      ? 'Penghasilan bulanan Anda telah mencapai nisab (setara 85 gram emas / 12 bulan). Anda wajib menunaikan zakat penghasilan sebesar 2,5%.'
      : 'Penghasilan bulanan Anda belum mencapai nisab. Anda belum wajib zakat penghasilan, namun tetap dianjurkan bersedekah semampunya.',
  };
}

/**
 * Pure function: Zakat Maal (Tabungan, Emas, Investasi, Aset)
 * - Nisab = 85 gram emas * hargaEmas
 * - Wajib zakat jika (aset - hutang) >= nisab DAN haul 1 tahun hijriyah terpenuhi
 * - Kadar = 2.5% dibulatkan integer Rupiah penuh
 */
export function calculateZakatMaal(
  aset,
  hutang = 0,
  haulTerpenuhi = true,
  hargaEmas = DEFAULT_HARGA_EMAS
) {
  const totalAset = Math.round(toNonNegativeNumber(aset, 0));
  const totalHutang = Math.round(toNonNegativeNumber(hutang, 0));
  const acuanHargaEmas = Math.round(toNonNegativeNumber(hargaEmas, DEFAULT_HARGA_EMAS));
  const isHaulTerpenuhi = Boolean(haulTerpenuhi);

  const nisabMaal = Math.round(NISAB_EMAS_GRAM * acuanHargaEmas);
  const hartaBersih = Math.max(0, totalAset - totalHutang);
  const mencapaiNisab = nisabMaal > 0 && hartaBersih >= nisabMaal;
  const wajibZakat = isHaulTerpenuhi && mencapaiNisab;
  const nominalZakat = wajibZakat ? Math.round(hartaBersih * KADAR_ZAKAT) : 0;
  const persentaseNisab =
    nisabMaal > 0 ? Math.min(100, Math.round((hartaBersih / nisabMaal) * 100)) : 0;

  let status = 'Belum Wajib Zakat';
  let keterangan =
    'Harta bersih Anda belum mencapai nisab setara 85 gram emas. Anda belum wajib zakat maal, namun dianjurkan berinfak/bersedekah.';

  if (wajibZakat) {
    status = 'Wajib Zakat';
    keterangan =
      'Harta bersih Anda telah mencapai nisab (85 gram emas) dan memenuhi haul 1 tahun hijriyah. Anda wajib menunaikan zakat maal sebesar 2,5%.';
  } else if (mencapaiNisab && !isHaulTerpenuhi) {
    status = 'Belum Wajib Zakat';
    keterangan =
      'Harta bersih Anda sudah mencapai nisab 85 gram emas, namun belum memenuhi syarat haul (masa kepemilikan 1 tahun hijriyah).';
  }

  return {
    jenis: 'maal',
    totalAset,
    totalHutang,
    hartaBersih,
    haulTerpenuhi: isHaulTerpenuhi,
    hargaEmasPerGram: acuanHargaEmas,
    nisabMaal,
    mencapaiNisab,
    kadarPersen: 2.5,
    wajibZakat,
    status,
    nominalZakat,
    selisihNisab: hartaBersih - nisabMaal,
    persentaseNisab,
    keterangan,
  };
}

/**
 * Pure function: Zakat Fitrah
 * - Setara 2,5 kg atau 3,5 liter beras per jiwa
 * - Nominal = jumlahJiwa * Math.round(2.5 * hargaBeras)
 */
export function calculateZakatFitrah(
  jumlahJiwa,
  hargaBeras = DEFAULT_HARGA_BERAS
) {
  const jiwa = Math.max(0, Math.floor(toNonNegativeNumber(jumlahJiwa, 0)));
  const acuanHargaBeras = Math.round(toNonNegativeNumber(hargaBeras, DEFAULT_HARGA_BERAS));

  const nominalPerJiwa = Math.round(acuanHargaBeras * FITRAH_BERAS_KG);
  const nominalZakat = Math.round(jiwa * nominalPerJiwa);
  const totalBerasKg = Number((jiwa * FITRAH_BERAS_KG).toFixed(1));
  const totalBerasLiter = Number((jiwa * FITRAH_BERAS_LITER).toFixed(1));
  const wajibZakat = jiwa > 0;

  return {
    jenis: 'fitrah',
    jumlahJiwa: jiwa,
    hargaBerasPerKg: acuanHargaBeras,
    takaranKgPerJiwa: FITRAH_BERAS_KG,
    takaranLiterPerJiwa: FITRAH_BERAS_LITER,
    nominalPerJiwa,
    totalBerasKg,
    totalBerasLiter,
    wajibZakat,
    status: wajibZakat ? 'Wajib Zakat' : 'Belum Wajib Zakat',
    nominalZakat,
    keterangan: wajibZakat
      ? `Zakat fitrah untuk ${jiwa} jiwa setara ${totalBerasKg} kg (${totalBerasLiter} liter) beras atau uang senilai Rp ${nominalZakat.toLocaleString('id-ID')}.`
      : 'Masukkan jumlah jiwa minimal 1 orang untuk menghitung zakat fitrah.',
  };
}

export const ZakatCalculatorService = {
  calculateZakatPenghasilan,
  calculateZakatMaal,
  calculateZakatFitrah,
};

export default ZakatCalculatorService;
