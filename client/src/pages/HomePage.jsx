import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CircleHelp,
  HeartHandshake,
  Scale,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import DalilCard from '../components/DalilCard.jsx';
import MustahikGrid from '../components/MustahikGrid.jsx';
import { edukasiService, kalkulatorService } from '../services/api.js';
import { formatIDR } from '../utils/currency.js';

const quickModules = [
  {
    to: '/edukasi',
    title: 'Ensiklopedia Fiqh',
    description:
      'Pelajari pengertian, hukum syariat, rukun, hikmah, dan 8 golongan mustahik lengkap dengan dalil shahih.',
    icon: BookOpen,
    cta: 'Buka Ensiklopedia',
  },
  {
    to: '/panduan-doa',
    title: 'Panduan, Niat & Doa',
    description:
      'Langkah penyaluran zakat, bacaan niat fitrah & maal, doa muzaki-mustahik, salin teks, dan audio pelafalan.',
    icon: HeartHandshake,
    cta: 'Lihat Panduan',
  },
  {
    to: '/kalkulator',
    title: 'Kalkulator Zakat',
    description:
      'Hitung Zakat Penghasilan, Zakat Maal, dan Zakat Fitrah secara real-time mengacu standar nisab BAZNAS.',
    icon: Calculator,
    cta: 'Hitung Sekarang',
  },
  {
    to: '/faq',
    title: 'FAQ & Rujukan Fiqh',
    description:
      'Temukan jawaban zakat kontemporer (saham, kripto, KPR) beserta daftar kitab muktamad dan Fatwa MUI.',
    icon: CircleHelp,
    cta: 'Jelajahi FAQ',
  },
];

export default function HomePage() {
  const [nisab, setNisab] = useState(null);
  const [featuredEdukasi, setFeaturedEdukasi] = useState([]);
  const [mustahik, setMustahik] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const loadHomeData = async () => {
      try {
        const [nisabRes, eduRes, mustahikRes] = await Promise.allSettled([
          kalkulatorService.getNisab(),
          edukasiService.getAll(),
          edukasiService.getMustahik(),
        ]);

        if (!active) return;
        if (nisabRes.status === 'fulfilled' && nisabRes.value?.success) {
          setNisab(nisabRes.value.data);
        }
        if (eduRes.status === 'fulfilled' && eduRes.value?.success) {
          setFeaturedEdukasi(eduRes.value.data.items.slice(0, 3));
        }
        if (mustahikRes.status === 'fulfilled' && mustahikRes.value?.success) {
          setMustahik(mustahikRes.value.data.items.slice(0, 4));
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      {/* Hero Section Syiar Dakwah */}
      <section className="hero-serene islamic-pattern relative overflow-hidden px-5 pb-16 pt-12 text-[#f1f5f9] sm:px-6 md:pb-24 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#93c5fd]/25 bg-white/8 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#bfdbfe] backdrop-blur-sm">
              <Sparkles size={14} />
              Pusat Edukasi Fiqh Zakat &amp; Risalah Dakwah
            </span>

            <h1 className="mt-6 font-serif text-[2rem] font-bold leading-[1.2] text-white sm:text-5xl md:text-[3.35rem]">
              Menyucikan Harta, Menenangkan Jiwa dengan{' '}
              <span className="bg-gradient-to-r from-[#bfdbfe] via-[#f4efe4] to-[#93c5fd] bg-clip-text text-transparent">
                Ilmu &amp; Zakat
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#cbd5e1] sm:text-base md:text-lg">
              Pahami ketentuan fiqh zakat secara jernih, lafalkan niat serta doa sesuai sunnah,
              dan hitung kewajiban zakat Anda secara presisi berdasarkan standar Fatwa MUI dan
              BAZNAS RI.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                to="/kalkulator"
                className="btn-warm-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold"
              >
                <Calculator size={18} />
                Hitung Zakat Anda
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/edukasi"
                className="btn-glass-gradient inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold"
              >
                <BookOpen size={18} />
                Pelajari Fiqh Zakat
              </Link>
            </div>

            <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#93c5fd]/20 bg-white/7 px-5 py-5 backdrop-blur-sm">
              <p className="font-arabic text-lg text-[#f3ebd8] sm:text-2xl" dir="rtl" lang="ar">
                خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا
              </p>
              <p className="mt-2 text-xs leading-6 text-[#cbd5e1] sm:text-sm">
                “Ambillah zakat dari harta mereka, guna membersihkan dan menyucikan mereka...” — QS.
                At-Taubah: 103
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Acuan Nisab Strip */}
      <BaseContainer className="relative z-10 mt-6 sm:-mt-8">
        <div className="card-serene grid gap-5 rounded-2xl p-6 sm:grid-cols-3 md:p-7">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#e8f0fe] to-[#f4f1e8] text-[#1d4ed8]">
              <Scale size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                Nisab Tahunan (85 gr Emas)
              </p>
              <p className="mt-1 text-lg font-bold text-[#0f1b3a]">
                {nisab ? formatIDR(nisab.emas.nisab_tahunan) : formatIDR(119000000)}
              </p>
              <p className="mt-0.5 text-xs text-[#64748b]">
                Acuan emas: {nisab ? formatIDR(nisab.emas.harga_pasar) : formatIDR(1400000)}/gr
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-t border-[#e2e7f0] pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#e8f0fe] to-[#f4f1e8] text-[#1d4ed8]">
              <Calculator size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                Nisab Zakat Profesi / Bulan
              </p>
              <p className="mt-1 text-lg font-bold text-[#0f1b3a]">
                {nisab ? formatIDR(nisab.emas.nisab_bulanan) : formatIDR(9916667)}
              </p>
              <p className="mt-0.5 text-xs text-[#64748b]">Kadar zakat 2,5% dari penghasilan</p>
            </div>
          </div>

          <div className="flex items-start gap-4 border-t border-[#e2e7f0] pt-5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#e8f0fe] to-[#f4f1e8] text-[#1d4ed8]">
              <ShieldCheck size={20} />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
                Zakat Fitrah (2,5 kg Beras)
              </p>
              <p className="mt-1 text-lg font-bold text-[#0f1b3a]">
                {nisab ? formatIDR(nisab.beras.fitrah_per_jiwa) : formatIDR(37500)}
                <span className="text-xs font-normal text-[#64748b]"> / jiwa</span>
              </p>
              <p className="mt-0.5 text-xs text-[#64748b]">
                Acuan beras: {nisab ? formatIDR(nisab.beras.harga_pasar) : formatIDR(15000)}/kg
              </p>
            </div>
          </div>
        </div>
      </BaseContainer>

      {/* Quick-Access Module Cards */}
      <section className="py-16 md:py-20">
        <BaseContainer>
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                Layanan Utama
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                Panduan Lengkap Ibadah Zakat
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#475569]">
              Dirancang terstruktur dan mudah diakses agar setiap muslim dapat memahami serta
              menunaikan zakat dengan penuh ketenangan.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.to}
                  className="card-serene group flex flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b7c8eb]"
                >
                  <div className="mb-4 grid size-12 place-items-center rounded-xl bg-gradient-to-br from-[#e8f0fe] via-[#eef3fc] to-[#f4f1e8] text-[#1d4ed8] ring-1 ring-[#d1ddf3] transition group-hover:from-[#11214e] group-hover:to-[#2563eb] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0f1b3a]">{mod.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-6 text-[#475569]">
                    {mod.description}
                  </p>
                  <Link
                    to={mod.to}
                    className="btn-soft-gradient mt-5 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  >
                    {mod.cta}
                    <ArrowRight size={14} />
                  </Link>
                </article>
              );
            })}
          </div>
        </BaseContainer>
      </section>

      {/* Highlight Materi Edukasi */}
      <section className="islamic-pattern-sage border-y border-[#dfe3ec] bg-[#eceef4]/75 py-16 md:py-20">
        <BaseContainer>
          <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                Ensiklopedia Fiqh
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                Fondasi Syariat Zakat
              </h2>
            </div>
            <Link
              to="/edukasi"
              className="btn-primary-gradient inline-flex items-center gap-2 self-start rounded-xl px-4 py-2.5 text-xs font-semibold sm:self-auto"
            >
              Lihat Semua Materi
              <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-56 animate-pulse rounded-2xl bg-[#e1e6f0]" />
              ))}
            </div>
          ) : featuredEdukasi.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3">
              {featuredEdukasi.map((item) => (
                <article
                  key={item.slug}
                  className="card-serene flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#b7c8eb]"
                >
                  <span className="inline-flex w-fit rounded-full bg-[#e8f0fe] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                    {item.kategori}
                  </span>
                  <h3 className="mt-3 font-serif text-xl font-bold leading-snug text-[#0f1b3a]">
                    {item.judul}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-6 text-[#475569]">
                    {item.deskripsi}
                  </p>
                  <Link
                    to={`/edukasi/${item.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1d4ed8] transition hover:text-[#11214e]"
                  >
                    Baca selengkapnya &amp; dalil
                    <ArrowRight size={15} />
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <DalilCard
              arab="وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ"
              latin="Wa aqiimush-shalaata wa aatuz-zakaata warka‘uu ma‘ar-raaki‘iin."
              terjemahan="Dan laksanakanlah salat, tunaikanlah zakat, dan rukuklah beserta orang yang rukuk."
              sumber="QS. Al-Baqarah: 43 — Terjemahan Kemenag RI"
            />
          )}
        </BaseContainer>
      </section>

      {/* Preview 8 Golongan Mustahik */}
      {mustahik.length > 0 && (
        <section className="py-16 md:py-20">
          <BaseContainer>
            <div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                  QS. At-Taubah: 60
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                  Mengenal 8 Golongan Mustahik
                </h2>
              </div>
              <Link
                to="/edukasi#mustahik"
                className="btn-soft-gradient inline-flex items-center gap-1.5 self-start rounded-xl px-4 py-2.5 text-xs font-semibold sm:self-auto"
              >
                Lihat 8 Golongan Lengkap
                <ArrowRight size={14} />
              </Link>
            </div>
            <MustahikGrid items={mustahik} />
          </BaseContainer>
        </section>
      )}
    </>
  );
}
