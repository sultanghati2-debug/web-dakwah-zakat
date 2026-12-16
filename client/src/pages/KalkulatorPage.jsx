import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Calculator,
  CheckCircle2,
  Coins,
  Download,
  HeartHandshake,
  Info,
  Printer,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import CurrencyInput from '../components/CurrencyInput.jsx';
import ToastNotification from '../components/ToastNotification.jsx';
import { useToast } from '../hooks/useToast.js';
import { kalkulatorService } from '../services/api.js';
import { formatIDR } from '../utils/currency.js';
import {
  calculateZakatFitrahClient,
  calculateZakatMaalClient,
  calculateZakatPenghasilanClient,
  DEFAULT_HARGA_BERAS,
  DEFAULT_HARGA_EMAS,
} from '../utils/zakatFormula.js';

const tabs = [
  { id: 'penghasilan', shortLabel: 'Penghasilan', label: 'Zakat Penghasilan', icon: Briefcase },
  { id: 'maal', shortLabel: 'Maal', label: 'Zakat Maal', icon: Coins },
  { id: 'fitrah', shortLabel: 'Fitrah', label: 'Zakat Fitrah', icon: Users },
];

const berasPresets = [
  { label: 'Standar BAZNAS', harga: 15000, desc: 'Rp 15.000/kg' },
  { label: 'Beras Medium', harga: 16000, desc: 'Rp 16.000/kg' },
  { label: 'Beras Premium', harga: 18000, desc: 'Rp 18.000/kg' },
];

export default function KalkulatorPage() {
  const [activeTab, setActiveTab] = useState('penghasilan');
  const [nisabInfo, setNisabInfo] = useState(null);
  const [showAcuanEditor, setShowAcuanEditor] = useState(false);

  // Acuan komoditas
  const [hargaEmas, setHargaEmas] = useState(DEFAULT_HARGA_EMAS);
  const [hargaBeras, setHargaBeras] = useState(DEFAULT_HARGA_BERAS);

  // Tab 1: Penghasilan
  const [gajiBulanan, setGajiBulanan] = useState(0);
  const [penghasilanTambahan, setPenghasilanTambahan] = useState(0);
  const [pengeluaranBulanan, setPengeluaranBulanan] = useState(0);

  // Tab 2: Maal
  const [tabungan, setTabungan] = useState(0);
  const [emasPerak, setEmasPerak] = useState(0);
  const [investasi, setInvestasi] = useState(0);
  const [hutang, setHutang] = useState(0);
  const [haulTerpenuhi, setHaulTerpenuhi] = useState(true);

  // Tab 3: Fitrah
  const [jumlahJiwa, setJumlahJiwa] = useState(1);

  // Server verification state keyed by input snapshot
  const [serverVerification, setServerVerification] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    let active = true;
    kalkulatorService
      .getNisab()
      .then((res) => {
        if (!active || !res?.success) return;
        setNisabInfo(res.data);
        if (res.data?.emas?.harga_pasar) setHargaEmas(res.data.emas.harga_pasar);
        if (res.data?.beras?.harga_pasar) setHargaBeras(res.data.beras.harga_pasar);
      })
      .catch(() => {
        // Fallback default tetap berjalan mulus di sisi klien
      });
    return () => {
      active = false;
    };
  }, []);

  const inputSignature = `${activeTab}|${gajiBulanan}|${penghasilanTambahan}|${pengeluaranBulanan}|${tabungan}|${emasPerak}|${investasi}|${hutang}|${haulTerpenuhi}|${jumlahJiwa}|${hargaEmas}|${hargaBeras}`;

  // Real-time client computation
  const liveResult = useMemo(() => {
    if (activeTab === 'penghasilan') {
      return calculateZakatPenghasilanClient(
        gajiBulanan + penghasilanTambahan,
        pengeluaranBulanan,
        hargaEmas
      );
    }
    if (activeTab === 'maal') {
      return calculateZakatMaalClient(
        tabungan + emasPerak + investasi,
        hutang,
        haulTerpenuhi,
        hargaEmas
      );
    }
    return calculateZakatFitrahClient(jumlahJiwa, hargaBeras);
  }, [
    activeTab,
    gajiBulanan,
    penghasilanTambahan,
    pengeluaranBulanan,
    tabungan,
    emasPerak,
    investasi,
    hutang,
    haulTerpenuhi,
    jumlahJiwa,
    hargaEmas,
    hargaBeras,
  ]);

  const serverResult =
    serverVerification && serverVerification.signature === inputSignature
      ? serverVerification.data
      : null;

  const handleServerVerify = async () => {
    setVerifying(true);
    try {
      let payload;
      if (activeTab === 'penghasilan') {
        payload = {
          jenis: 'penghasilan',
          pendapatan: gajiBulanan,
          penghasilanTambahan,
          pengeluaran: pengeluaranBulanan,
          hargaEmas,
        };
      } else if (activeTab === 'maal') {
        payload = {
          jenis: 'maal',
          tabungan,
          emasPerak,
          investasi,
          hutang,
          haulTerpenuhi,
          hargaEmas,
        };
      } else {
        payload = {
          jenis: 'fitrah',
          jumlahJiwa: Math.max(1, jumlahJiwa),
          hargaBeras,
        };
      }

      const res = await kalkulatorService.hitung(payload);
      if (res?.success) {
        setServerVerification({ signature: inputSignature, data: res.data });
        showToast('Perhitungan terverifikasi presisi dengan server BAZNAS engine');
      }
    } catch {
      showToast('Server sedang tidak terjangkau. Perhitungan lokal tetap akurat.', 'error');
    } finally {
      setVerifying(false);
    }
  };

  const handleReset = () => {
    if (activeTab === 'penghasilan') {
      setGajiBulanan(0);
      setPenghasilanTambahan(0);
      setPengeluaranBulanan(0);
    } else if (activeTab === 'maal') {
      setTabungan(0);
      setEmasPerak(0);
      setInvestasi(0);
      setHutang(0);
      setHaulTerpenuhi(true);
    } else {
      setJumlahJiwa(1);
    }
    setServerVerification(null);
    showToast('Formulir kalkulator telah direset');
  };

  const handleDownloadSummary = () => {
    const result = serverResult || liveResult;
    const tanggal = new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const lines = [
      '===============================================',
      'RINGKASAN PERHITUNGAN ZAKAT — SAKINAH ZAKAT',
      `Tanggal: ${tanggal}`,
      '===============================================',
      `Jenis Zakat      : ${
        activeTab === 'penghasilan'
          ? 'Zakat Penghasilan (Profesi)'
          : activeTab === 'maal'
            ? 'Zakat Maal (Harta)'
            : 'Zakat Fitrah'
      }`,
      `Status           : ${result.status}`,
      `Nominal Zakat    : ${formatIDR(result.nominalZakat)}`,
      '',
    ];

    if (activeTab === 'penghasilan') {
      lines.push(
        `Total Penghasilan: ${formatIDR(result.pendapatan)}`,
        `Pengeluaran Pokok: ${formatIDR(result.pengeluaran)}`,
        `Penghasilan Neto : ${formatIDR(result.penghasilanBersih)}`,
        `Nisab Bulanan    : ${formatIDR(result.nisabBulanan)} (85 gr emas / 12)`,
        `Estimasi Tahunan : ${formatIDR(result.nominalZakatTahunan)}`
      );
    } else if (activeTab === 'maal') {
      lines.push(
        `Total Aset       : ${formatIDR(result.totalAset)}`,
        `Hutang Jatuh Tempo: ${formatIDR(result.totalHutang)}`,
        `Harta Bersih     : ${formatIDR(result.hartaBersih)}`,
        `Nisab (85 gr)    : ${formatIDR(result.nisabMaal)}`,
        `Haul 1 Tahun     : ${result.haulTerpenuhi ? 'Terpenuhi' : 'Belum Terpenuhi'}`
      );
    } else {
      lines.push(
        `Jumlah Jiwa      : ${result.jumlahJiwa} orang`,
        `Harga Beras/kg   : ${formatIDR(result.hargaBerasPerKg)}`,
        `Nominal / Jiwa   : ${formatIDR(result.nominalPerJiwa)}`,
        `Setara Beras     : ${result.totalBerasKg} kg (${result.totalBerasLiter} liter)`
      );
    }

    lines.push('', `Keterangan: ${result.keterangan}`, '===============================================');

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ringkasan-zakat-${activeTab}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Ringkasan zakat berhasil diunduh (.txt)');
  };

  const displayResult = serverResult || liveResult;

  return (
    <>
      <section className="hero-serene islamic-pattern no-print py-12 text-white md:py-16">
        <BaseContainer>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#93c5fd]/25 bg-white/8 px-3.5 py-1 text-xs font-semibold text-[#bfdbfe]">
            <Calculator size={14} />
            Engine Kalkulator Zakat Presisi
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-[1.9rem] font-bold leading-snug sm:text-4xl md:text-5xl">
            Kalkulator Zakat Penghasilan, Maal &amp; Fitrah
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-7 text-[#cbd5e1] sm:text-base">
            Hitung kewajiban zakat Anda secara instan dan privat (tanpa menyimpan data pribadi)
            sesuai formula Fatwa MUI dan regulasi BAZNAS RI.
          </p>
        </BaseContainer>
      </section>

      <BaseContainer className="py-12 md:py-14">
        {/* Banner Acuan Nisab + Opsi Sesuaikan Harga */}
        <div className="card-serene no-print mb-8 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 text-xs sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2 sm:space-y-0 sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#1d4ed8]">
                <ShieldCheck size={16} />
                Acuan Nisab Aktif ({nisabInfo?.source === 'database' ? 'Database' : 'Standar'})
              </span>
              <div className="flex flex-wrap gap-x-5 gap-y-1">
                <span className="text-[#475569]">
                  Emas: <strong className="text-[#0f1b3a]">{formatIDR(hargaEmas)}/gr</strong>
                </span>
                <span className="text-[#475569]">
                  Beras: <strong className="text-[#0f1b3a]">{formatIDR(hargaBeras)}/kg</strong>
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAcuanEditor((prev) => !prev)}
              className="btn-soft-gradient inline-flex items-center justify-center gap-1.5 self-start rounded-xl px-4 py-2 text-xs font-semibold sm:self-auto"
            >
              <SlidersHorizontal size={14} />
              {showAcuanEditor ? 'Tutup Pengaturan Harga' : 'Sesuaikan Harga Acuan'}
            </button>
          </div>

          {showAcuanEditor && (
            <div className="mt-5 grid gap-5 border-t border-[#e2e7f0] pt-5 sm:grid-cols-2">
              <CurrencyInput
                id="acuan-emas"
                label="Harga Emas Murni per Gram"
                value={hargaEmas}
                onChange={(val) => setHargaEmas(val || 0)}
                helperText={`Nisab 85 gr = ${formatIDR(hargaEmas * 85)} / tahun`}
              />
              <CurrencyInput
                id="acuan-beras"
                label="Harga Beras Konsumsi per Kg"
                value={hargaBeras}
                onChange={(val) => setHargaBeras(val || 0)}
                helperText={`Fitrah 2,5 kg = ${formatIDR(Math.round(hargaBeras * 2.5))} / jiwa`}
              />
            </div>
          )}
        </div>

        {/* Tab Selector — 3 kolom sejajar ringkas di mobile */}
        <div className="no-print mb-8 grid grid-cols-3 gap-1.5 rounded-2xl border border-[#dce2ee] bg-[#edf0f7] p-1.5 sm:gap-2 sm:p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-xs font-semibold transition sm:flex-row sm:gap-2 sm:px-4 sm:py-3 sm:text-sm ${
                  active
                    ? 'btn-primary-gradient'
                    : 'text-[#475569] hover:bg-white/70 hover:text-[#14285c]'
                }`}
              >
                <Icon size={16} />
                <span className="sm:hidden">{tab.shortLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Grid Form + Card Hasil */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Kolom Form Input */}
          <div className="card-serene no-print rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-7 flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-bold text-[#0f1b3a] sm:text-2xl">
                  {activeTab === 'penghasilan'
                    ? 'Form Zakat Penghasilan (Profesi)'
                    : activeTab === 'maal'
                      ? 'Form Zakat Maal (Harta Simpanan)'
                      : 'Form Zakat Fitrah'}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748b]">
                  Hasil dihitung otomatis secara real-time saat Anda mengisi angka.
                </p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="btn-soft-gradient inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
              >
                <RotateCcw size={14} />
                Reset
              </button>
            </div>

            {activeTab === 'penghasilan' && (
              <div className="space-y-5">
                <CurrencyInput
                  id="gaji-bulanan"
                  label="Gaji / Penghasilan Bulanan"
                  value={gajiBulanan}
                  onChange={setGajiBulanan}
                  placeholder="10.000.000"
                  helperText="Masukkan gaji pokok, tunjangan tetap, atau pendapatan profesi per bulan."
                />
                <CurrencyInput
                  id="penghasilan-tambahan"
                  label="Penghasilan Tambahan (Bonus, THR, Honor)"
                  value={penghasilanTambahan}
                  onChange={setPenghasilanTambahan}
                  placeholder="0"
                  optional
                />
                <CurrencyInput
                  id="pengeluaran-pokok"
                  label="Pengeluaran Kebutuhan Pokok & Hutang Jatuh Tempo"
                  value={pengeluaranBulanan}
                  onChange={setPengeluaranBulanan}
                  placeholder="0"
                  optional
                  helperText="Biarkan Rp 0 jika ingin menggunakan metode penghasilan bruto (lebih utama), atau isi untuk metode neto."
                />
              </div>
            )}

            {activeTab === 'maal' && (
              <div className="space-y-5">
                <CurrencyInput
                  id="saldo-tabungan"
                  label="Saldo Tabungan, Giro & Deposito"
                  value={tabungan}
                  onChange={setTabungan}
                  placeholder="50.000.000"
                />
                <CurrencyInput
                  id="nilai-emas"
                  label="Nilai Emas, Perak & Logam Mulia Simpanan"
                  value={emasPerak}
                  onChange={setEmasPerak}
                  placeholder="75.000.000"
                  optional
                />
                <CurrencyInput
                  id="nilai-investasi"
                  label="Nilai Saham, Reksadana, Properti Komersial & Aset Dagang"
                  value={investasi}
                  onChange={setInvestasi}
                  placeholder="0"
                  optional
                />
                <CurrencyInput
                  id="hutang-jatuh-tempo"
                  label="Hutang / Cicilan Jatuh Tempo Saat Ini"
                  value={hutang}
                  onChange={setHutang}
                  placeholder="0"
                  optional
                  helperText="Hanya hutang yang jatuh tempo pada periode berjalan, bukan total sisa pokok KPR jangka panjang."
                />

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#dce2ee] bg-[#f3f6fb] p-4">
                  <input
                    type="checkbox"
                    checked={haulTerpenuhi}
                    onChange={(e) => setHaulTerpenuhi(e.target.checked)}
                    className="mt-1 size-4 accent-[#2563eb]"
                  />
                  <span>
                    <strong className="block text-sm font-semibold text-[#0f1b3a]">
                      Harta telah dimiliki selama 1 tahun hijriyah (Haul terpenuhi)
                    </strong>
                    <span className="mt-0.5 block text-xs text-[#475569]">
                      Zakat maal wajib ditunaikan apabila harta mencapai nisab dan telah genap 1
                      tahun kepemilikan.
                    </span>
                  </span>
                </label>
              </div>
            )}

            {activeTab === 'fitrah' && (
              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="jumlah-jiwa"
                    className="mb-2 block text-sm font-semibold text-[#152447]"
                  >
                    Jumlah Anggota Keluarga / Tanggungan (Jiwa)
                  </label>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setJumlahJiwa((prev) => Math.max(1, prev - 1))}
                      className="btn-soft-gradient grid size-11 place-items-center rounded-xl text-lg font-bold"
                      aria-label="Kurangi jumlah jiwa"
                    >
                      −
                    </button>
                    <input
                      id="jumlah-jiwa"
                      type="number"
                      min={1}
                      max={1000}
                      value={jumlahJiwa}
                      onChange={(e) =>
                        setJumlahJiwa(Math.max(0, Math.min(1000, Number(e.target.value) || 0)))
                      }
                      className="w-28 rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-4 py-2.5 text-center text-lg font-bold text-[#0f1b3a] outline-none focus:border-[#2563eb]"
                    />
                    <button
                      type="button"
                      onClick={() => setJumlahJiwa((prev) => Math.min(1000, prev + 1))}
                      className="btn-soft-gradient grid size-11 place-items-center rounded-xl text-lg font-bold"
                      aria-label="Tambah jumlah jiwa"
                    >
                      +
                    </button>
                    <span className="text-sm text-[#475569]">Jiwa</span>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold text-[#152447]">
                    Pilih Patokan Kualitas Beras Konsumsi
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {berasPresets.map((preset) => {
                      const active = hargaBeras === preset.harga;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setHargaBeras(preset.harga)}
                          className={`rounded-2xl p-3.5 text-left transition ${
                            active
                              ? 'btn-primary-gradient'
                              : 'border border-[#dce2ee] bg-[#f3f6fb] text-[#1e293b] hover:bg-[#e8effa]'
                          }`}
                        >
                          <strong className="block text-xs font-bold">{preset.label}</strong>
                          <span
                            className={`mt-0.5 block text-xs ${
                              active ? 'text-[#dbeafe]' : 'text-[#64748b]'
                            }`}
                          >
                            {preset.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <CurrencyInput
                  id="harga-beras-custom"
                  label="Atau Masukkan Harga Beras per Kg"
                  value={hargaBeras}
                  onChange={setHargaBeras}
                  helperText={`Takaran standar per jiwa: 2,5 kg atau 3,5 liter beras (${formatIDR(
                    Math.round(hargaBeras * 2.5)
                  )} / jiwa).`}
                />
              </div>
            )}

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#e2e7f0] pt-6 sm:flex-row sm:items-center">
              <p className="inline-flex items-center gap-1.5 text-xs text-[#64748b]">
                <Info size={14} className="shrink-0" />
                Privasi terjaga: nominal tidak disimpan ke database.
              </p>
              <button
                type="button"
                onClick={handleServerVerify}
                disabled={verifying}
                className="btn-primary-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold disabled:opacity-60 sm:w-auto sm:py-2.5"
              >
                <ShieldCheck size={16} />
                {verifying ? 'Memverifikasi...' : 'Verifikasi via Server Engine'}
              </button>
            </div>
          </div>

          {/* Kolom Card Rincian Hasil */}
          <div className="lg:col-span-5">
            <div className="card-serene print-card sticky top-24 overflow-hidden rounded-3xl">
              {/* Header Status Card */}
              <div
                className={`p-6 ${
                  displayResult.wajibZakat
                    ? 'hero-serene text-white'
                    : 'bg-gradient-to-br from-[#eef2fa] via-[#f4f5f8] to-[#f4f1e8] text-[#0f1b3a]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                      displayResult.wajibZakat
                        ? 'bg-white/12 text-[#bfdbfe] ring-1 ring-[#93c5fd]/30'
                        : 'bg-white text-[#475569] ring-1 ring-[#d6dff0]'
                    }`}
                  >
                    <CheckCircle2 size={14} />
                    {displayResult.status}
                  </span>

                  {serverResult && (
                    <span className="rounded-full bg-[#dbeafe]/20 px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-current/25">
                      Terverifikasi Server
                    </span>
                  )}
                </div>

                <p
                  className={`mt-4 text-xs font-medium uppercase tracking-wider ${
                    displayResult.wajibZakat ? 'text-[#bfdbfe]' : 'text-[#64748b]'
                  }`}
                >
                  Total Zakat yang Dikeluarkan
                </p>
                <p className="mt-1 font-serif text-4xl font-bold tracking-tight">
                  {formatIDR(displayResult.nominalZakat)}
                </p>

                {activeTab === 'penghasilan' && displayResult.wajibZakat && (
                  <p className="mt-1 text-xs text-[#cbd5e1]">
                    Estimasi per tahun (12 bulan):{' '}
                    <strong>{formatIDR(displayResult.nominalZakatTahunan)}</strong>
                  </p>
                )}

                {activeTab === 'fitrah' && displayResult.wajibZakat && (
                  <p className="mt-1 text-xs text-[#cbd5e1]">
                    Setara{' '}
                    <strong>
                      {displayResult.totalBerasKg} kg ({displayResult.totalBerasLiter} liter)
                    </strong>{' '}
                    beras
                  </p>
                )}
              </div>

              {/* Progress Bar Nisab (untuk Penghasilan & Maal) */}
              <div className="space-y-4 p-6">
                {activeTab !== 'fitrah' && (
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="font-medium text-[#475569]">Pencapaian Batas Nisab</span>
                      <span className="font-bold text-[#1d4ed8]">
                        {displayResult.persentaseNisab}%
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#e4eaf6]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#11214e] via-[#1d4ed8] to-[#60a5fa] transition-all duration-300"
                        style={{ width: `${displayResult.persentaseNisab}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Rincian Breakdown */}
                <dl className="space-y-2.5 rounded-2xl border border-[#e1e6f0] bg-[#f7f9fc] p-4 text-sm">
                  {activeTab === 'penghasilan' && (
                    <>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Total Penghasilan</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {formatIDR(displayResult.pendapatan)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Pengeluaran Pokok</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {formatIDR(displayResult.pengeluaran)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-[#e1e6f0] pt-2">
                        <dt className="font-medium text-[#1e293b]">Penghasilan Bersih</dt>
                        <dd className="font-bold text-[#0f1b3a]">
                          {formatIDR(displayResult.penghasilanBersih)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Nisab Bulanan (85gr / 12)</dt>
                        <dd className="font-semibold text-[#1d4ed8]">
                          {formatIDR(displayResult.nisabBulanan)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Kadar Zakat</dt>
                        <dd className="font-semibold text-[#0f1b3a]">2,5%</dd>
                      </div>
                    </>
                  )}

                  {activeTab === 'maal' && (
                    <>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Total Aset Harta</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {formatIDR(displayResult.totalAset)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Hutang Jatuh Tempo</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {formatIDR(displayResult.totalHutang)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-[#e1e6f0] pt-2">
                        <dt className="font-medium text-[#1e293b]">Harta Bersih</dt>
                        <dd className="font-bold text-[#0f1b3a]">
                          {formatIDR(displayResult.hartaBersih)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Nisab (85 gr Emas)</dt>
                        <dd className="font-semibold text-[#1d4ed8]">
                          {formatIDR(displayResult.nisabMaal)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Syarat Haul (1 Tahun)</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {displayResult.haulTerpenuhi ? 'Terpenuhi' : 'Belum Terpenuhi'}
                        </dd>
                      </div>
                    </>
                  )}

                  {activeTab === 'fitrah' && (
                    <>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Jumlah Jiwa</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {displayResult.jumlahJiwa} orang
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Harga Beras Acuan</dt>
                        <dd className="font-semibold text-[#0f1b3a]">
                          {formatIDR(displayResult.hargaBerasPerKg)}/kg
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#64748b]">Nominal per Jiwa (2,5 kg)</dt>
                        <dd className="font-semibold text-[#1d4ed8]">
                          {formatIDR(displayResult.nominalPerJiwa)}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-3 border-t border-[#e1e6f0] pt-2">
                        <dt className="font-medium text-[#1e293b]">Total Takaran Beras</dt>
                        <dd className="font-bold text-[#0f1b3a]">
                          {displayResult.totalBerasKg} kg / {displayResult.totalBerasLiter} liter
                        </dd>
                      </div>
                    </>
                  )}
                </dl>

                <p className="text-xs leading-6 text-[#475569]">{displayResult.keterangan}</p>

                {/* Tombol Aksi: Cetak, Unduh, Baca Niat */}
                <div className="no-print grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="btn-soft-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  >
                    <Printer size={15} />
                    Cetak Ringkasan
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="btn-soft-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold"
                  >
                    <Download size={15} />
                    Unduh (.txt)
                  </button>
                </div>

                <Link
                  to="/panduan-doa"
                  className="btn-primary-gradient no-print flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold"
                >
                  <HeartHandshake size={16} />
                  Lanjut Baca Niat &amp; Doa Penyaluran Zakat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </BaseContainer>

      <ToastNotification toast={toast} onClose={hideToast} />
    </>
  );
}
