import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, RefreshCw, Sparkles, Users } from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import DalilCard from '../components/DalilCard.jsx';
import MustahikGrid from '../components/MustahikGrid.jsx';
import { edukasiService } from '../services/api.js';

export default function EdukasiPage() {
  const [articles, setArticles] = useState([]);
  const [mustahikData, setMustahikData] = useState({ items: [], dalil_utama: null });
  const [selectedKategori, setSelectedKategori] = useState('semua');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([edukasiService.getAll(), edukasiService.getMustahik()])
      .then(([eduRes, mustahikRes]) => {
        if (!active) return;
        setArticles(eduRes.data?.items || []);
        setMustahikData({
          items: mustahikRes.data?.items || [],
          dalil_utama: mustahikRes.data?.dalil_utama || null,
        });
        setError('');
      })
      .catch(() => {
        if (active) {
          setError('Gagal memuat data edukasi dari server. Pastikan backend aktif lalu coba lagi.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const fetchData = () => {
    setLoading(true);
    setError('');
    setReloadTick((prev) => prev + 1);
  };

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.kategori).filter(Boolean)));
    return ['semua', ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (selectedKategori === 'semua') return articles;
    return articles.filter((a) => a.kategori === selectedKategori);
  }, [articles, selectedKategori]);

  return (
    <>
      {/* Header Banner */}
      <section className="hero-serene islamic-pattern py-12 text-white md:py-16">
        <BaseContainer>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#93c5fd]/25 bg-white/8 px-3.5 py-1 text-xs font-semibold text-[#bfdbfe]">
            <BookOpen size={14} />
            Ensiklopedia Fiqh Zakat
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-[1.9rem] font-bold leading-snug sm:text-4xl md:text-5xl">
            Memahami Syariat, Dalil &amp; 8 Golongan Mustahik
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-7 text-[#cbd5e1] sm:text-base">
            Kajian ringkas dan terstruktur mengenai pengertian, hukum wajib, rukun, hikmah, serta
            penerima zakat berdasarkan Al-Qur’an, Hadits Shahih, dan Fatwa MUI.
          </p>
        </BaseContainer>
      </section>

      <BaseContainer className="py-12 md:py-14">
        {error && (
          <div className="card-serene mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-[#e6d5b8] bg-[#fbf8f2] p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-[#8a5a19]">{error}</p>
            <button
              type="button"
              onClick={fetchData}
              className="btn-soft-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw size={14} />
              Muat Ulang
            </button>
          </div>
        )}

        {/* Filter Kategori — single-row horizontal scroll di mobile agar tidak penuh */}
        <div className="no-scrollbar mb-9 flex flex-nowrap items-center gap-2 overflow-x-auto rounded-2xl border border-[#dce2ee] bg-[#edf0f7]/90 p-2 sm:flex-wrap">
          {categories.map((cat) => {
            const active = selectedKategori === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedKategori(cat)}
                className={`shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'btn-primary-gradient'
                    : 'text-[#475569] hover:bg-white/80 hover:text-[#14285c]'
                }`}
              >
                {cat === 'semua' ? 'Semua Materi' : cat}
              </button>
            );
          })}
        </div>

        {/* Daftar Materi Edukasi + Dalil */}
        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-60 animate-pulse rounded-3xl bg-[#e3e8f2]" />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="card-serene overflow-hidden rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0fe] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                    <Sparkles size={13} />
                    {article.kategori}
                  </span>
                  <Link
                    to={`/edukasi/${article.slug}`}
                    className="btn-soft-gradient hidden items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold sm:inline-flex"
                  >
                    Buka Halaman Detail
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-[#0f1b3a] sm:text-3xl">
                  {article.judul}
                </h2>

                <p className="mt-3.5 text-sm leading-7 text-[#475569] sm:text-base sm:leading-8">
                  {article.deskripsi}
                </p>

                <div className="mt-6">
                  <DalilCard
                    arab={article.isi_dalil_arab}
                    latin={article.dalil_latin}
                    terjemahan={article.terjemahan}
                    sumber={article.sumber_rujukan}
                    compact
                  />
                </div>

                <div className="mt-5 sm:hidden">
                  <Link
                    to={`/edukasi/${article.slug}`}
                    className="btn-soft-gradient flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
                  >
                    Buka Halaman Detail
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Section 8 Golongan Mustahik */}
        <section id="mustahik" className="mt-20 scroll-mt-24">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                <Users size={14} />
                Penerima Zakat (Asnaf)
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                8 Golongan Mustahik Zakat
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#475569]">
              Allah SWT menetapkan secara langsung delapan golongan penerima zakat dalam Surah
              At-Taubah ayat 60.
            </p>
          </div>

          {mustahikData.dalil_utama && (
            <div className="mb-8">
              <DalilCard
                label="Dalil Utama 8 Asnaf"
                arab={mustahikData.dalil_utama.arab}
                latin={mustahikData.dalil_utama.latin}
                terjemahan={mustahikData.dalil_utama.terjemahan}
                sumber={mustahikData.dalil_utama.sumber}
              />
            </div>
          )}

          <MustahikGrid items={mustahikData.items} />
        </section>
      </BaseContainer>
    </>
  );
}
