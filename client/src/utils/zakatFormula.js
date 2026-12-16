export const NISAB_EMAS_GRAM = 85;
export const KADAR_ZAKAT = 0.025;
export const FITRAH_BERAS_KG = 2.5;
export const FITRAH_BERAS_LITER = 3.5;
export const DEFAULT_HARGA_EMAS = 1400000;
export const DEFAULT_HARGA_BERAS = 15000;

export function calculateZakatPenghasilanClient(
  pendapatan,
  pengeluaran = 0,
  hargaEmas = DEFAULT_HARGA_EMAS
) {
  const totalPendapatan = Math.max(0, Math.round(Number(pendapatan) || 0));
  const totalPengeluaran = Math.max(0, Math.round(Number(pengeluaran) || 0));
  const acuanEmas = Math.max(0, Math.round(Number(hargaEmas) || DEFAULT_HARGA_EMAS));

  const nisabTahunan = Math.round(NISAB_EMAS_GRAM * acuanEmas);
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
    hargaEmasPerGram: acuanEmas,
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

export function calculateZakatMaalClient(
  aset,
  hutang = 0,
  haulTerpenuhi = true,
  hargaEmas = DEFAULT_HARGA_EMAS
) {
  const totalAset = Math.max(0, Math.round(Number(aset) || 0));
  const totalHutang = Math.max(0, Math.round(Number(hutang) || 0));
  const acuanEmas = Math.max(0, Math.round(Number(hargaEmas) || DEFAULT_HARGA_EMAS));
  const isHaul = Boolean(haulTerpenuhi);

  const nisabMaal = Math.round(NISAB_EMAS_GRAM * acuanEmas);
  const hartaBersih = Math.max(0, totalAset - totalHutang);
  const mencapaiNisab = nisabMaal > 0 && hartaBersih >= nisabMaal;
  const wajibZakat = isHaul && mencapaiNisab;
  const nominalZakat = wajibZakat ? Math.round(hartaBersih * KADAR_ZAKAT) : 0;
  const persentaseNisab =
    nisabMaal > 0 ? Math.min(100, Math.round((hartaBersih / nisabMaal) * 100)) : 0;

  let keterangan =
    'Harta bersih Anda belum mencapai nisab setara 85 gram emas. Anda belum wajib zakat maal, namun dianjurkan berinfak/bersedekah.';
  if (wajibZakat) {
    keterangan =
      'Harta bersih Anda telah mencapai nisab (85 gram emas) dan memenuhi haul 1 tahun hijriyah. Anda wajib menunaikan zakat maal sebesar 2,5%.';
  } else if (mencapaiNisab && !isHaul) {
    keterangan =
      'Harta bersih Anda sudah mencapai nisab 85 gram emas, namun belum memenuhi syarat haul (masa kepemilikan 1 tahun hijriyah).';
  }

  return {
    jenis: 'maal',
    totalAset,
    totalHutang,
    hartaBersih,
    haulTerpenuhi: isHaul,
    hargaEmasPerGram: acuanEmas,
    nisabMaal,
    mencapaiNisab,
    kadarPersen: 2.5,
    wajibZakat,
    status: wajibZakat ? 'Wajib Zakat' : 'Belum Wajib Zakat',
    nominalZakat,
    selisihNisab: hartaBersih - nisabMaal,
    persentaseNisab,
    keterangan,
  };
}

export function calculateZakatFitrahClient(
  jumlahJiwa,
  hargaBeras = DEFAULT_HARGA_BERAS
) {
  const jiwa = Math.max(0, Math.floor(Number(jumlahJiwa) || 0));
  const acuanBeras = Math.max(0, Math.round(Number(hargaBeras) || DEFAULT_HARGA_BERAS));
  const nominalPerJiwa = Math.round(acuanBeras * FITRAH_BERAS_KG);
  const nominalZakat = Math.round(jiwa * nominalPerJiwa);
  const totalBerasKg = Number((jiwa * FITRAH_BERAS_KG).toFixed(1));
  const totalBerasLiter = Number((jiwa * FITRAH_BERAS_LITER).toFixed(1));
  const wajibZakat = jiwa > 0;

  return {
    jenis: 'fitrah',
    jumlahJiwa: jiwa,
    hargaBerasPerKg: acuanBeras,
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
