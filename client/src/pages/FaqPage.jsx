import { useEffect, useState } from 'react';
import {
  BookMarked,
  ChevronDown,
  CircleHelp,
  RefreshCw,
  Scale,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { faqService } from '../services/api.js';

const suggestedKeywords = ['kripto', 'saham', 'KPR', 'emas', 'THR', 'online'];

export default function FaqPage() {
  const [faqItems, setFaqItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [rujukanList, setRujukanList] = useState([]);
  const [selectedKategori, setSelectedKategori] = useState('semua');
  const [searchInput, setSearchInput] = useState('');
  const debouncedQuery = useDebounce(searchInput, 280);

  const [openIds, setOpenIds] = useState([]);
  const [multiExpand, setMultiExpand] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  // Muat kategori & daftar rujukan kitab fiqh sekali di awal
  useEffect(() => {
    let active = true;
    Promise.all([faqService.getKategori(), faqService.getRujukan()])
      .then(([katRes, rujRes]) => {
        if (!active) return;
        setCategories(katRes.data?.items || []);
        setRujukanList(rujRes.data?.items || []);
      })
      .catch(() => {
        // Error ditangani pada fetch utama FAQ
      });
    return () => {
      active = false;
    };
  }, []);

  // Fetch FAQ berdasarkan pencarian debounced & kategori aktif
  useEffect(() => {
    let active = true;
    const req = debouncedQuery.trim()
      ? faqService.search(debouncedQuery.trim(), selectedKategori)
      : faqService.getAll(selectedKategori);

    req
      .then((res) => {
        if (!active) return;
        const items = res.data?.items || [];
        setFaqItems(items);
        setOpenIds((prev) => (prev.length === 0 && items.length > 0 ? [items[0].id] : prev));
        setError('');
      })
      .catch(() => {
        if (active) {
          setError('Gagal memuat data FAQ dari server. Pastikan backend aktif.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
          setSearching(false);
        }
      });

    return () => {
      active = false;
    };
  }, [debouncedQuery, selectedKategori, reloadTick]);

  const fetchFaq = () => {
    setSearching(true);
    setError('');
    setReloadTick((prev) => prev + 1);
  };

  const toggleAccordion = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) return prev.filter((item) => item !== id);
      return multiExpand ? [...prev, id] : [id];
    });
  };

  const resetFilters = () => {
    setSearchInput('');
    setSelectedKategori('semua');
  };

  return (
    <>
      <section className="hero-serene islamic-pattern py-12 text-white md:py-16">
        <BaseContainer>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#93c5fd]/25 bg-white/8 px-3.5 py-1 text-xs font-semibold text-[#bfdbfe]">
            <CircleHelp size={14} />
            FAQ Kontemporer &amp; Rujukan Fiqh
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-[1.9rem] font-bold leading-snug sm:text-4xl md:text-5xl">
            Tanya Jawab Zakat Modern &amp; Kitab Rujukan
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-7 text-[#cbd5e1] sm:text-base">
            Temukan jawaban terkurasi atas persoalan zakat masa kini — mulai dari saham, aset
            kripto, cicilan KPR, hingga penyaluran zakat digital berbasis Fatwa MUI dan kitab
            fiqh muktamad.
          </p>

          {/* Live Search Bar */}
          <div className="mt-8 max-w-2xl">
            <div className="flex items-center rounded-2xl border border-white/25 bg-[#fbfaf6] px-4 py-2.5 shadow-lg backdrop-blur">
              <Search size={19} className="shrink-0 text-[#1d4ed8]" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Cari pertanyaan, misal: kripto, saham, KPR..."
                aria-label="Cari pertanyaan FAQ zakat"
                className="w-full bg-transparent px-3 py-1.5 text-sm text-[#0f1b3a] outline-none placeholder:text-[#64748b]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  className="rounded-lg p-1.5 text-[#64748b] transition hover:bg-[#e8eef9]"
                  aria-label="Hapus kata kunci pencarian"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
        </BaseContainer>
      </section>

      <BaseContainer className="py-12 md:py-14">
        {error && (
          <div className="card-serene mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-[#e6d5b8] bg-[#fbf8f2] p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-[#8a5a19]">{error}</p>
            <button
              type="button"
              onClick={fetchFaq}
              className="btn-soft-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw size={14} />
              Coba Lagi
            </button>
          </div>
        )}

        {/* Filter Kategori (single-row scroll di mobile) + Mode Expand */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto rounded-2xl border border-[#dce2ee] bg-[#edf0f7]/90 p-1.5 sm:flex-wrap">
            <button
              type="button"
              onClick={() => setSelectedKategori('semua')}
              className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedKategori === 'semua'
                  ? 'btn-primary-gradient'
                  : 'text-[#475569] hover:bg-white/80 hover:text-[#14285c]'
              }`}
            >
              Semua Kategori
            </button>
            {categories.map((cat) => {
              const active = selectedKategori === cat.kategori;
              return (
                <button
                  key={cat.kategori}
                  type="button"
                  onClick={() => setSelectedKategori(cat.kategori)}
                  className={`shrink-0 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'btn-primary-gradient'
                      : 'text-[#475569] hover:bg-white/80 hover:text-[#14285c]'
                  }`}
                >
                  {cat.kategori} ({cat.jumlah})
                </button>
              );
            })}
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 self-start text-xs font-medium text-[#475569] sm:self-auto">
            <input
              type="checkbox"
              checked={multiExpand}
              onChange={(e) => setMultiExpand(e.target.checked)}
              className="size-4 accent-[#2563eb]"
            />
            Buka beberapa item sekaligus
          </label>
        </div>

        {/* Status Jumlah Hasil */}
        <div className="mb-5 flex items-center justify-between text-xs text-[#64748b]">
          <span>
            {searching
              ? 'Menyaring pertanyaan...'
              : `Menampilkan ${faqItems.length} pertanyaan terverifikasi`}
            {debouncedQuery.trim() ? ` untuk "${debouncedQuery.trim()}"` : ''}
          </span>
        </div>

        {/* Daftar Accordion FAQ */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-16 animate-pulse rounded-2xl bg-[#e3e8f2]" />
            ))}
          </div>
        ) : faqItems.length === 0 ? (
          /* Empty State Informatif */
          <div className="card-serene rounded-3xl px-6 py-12 text-center">
            <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-[#e8f0fe] to-[#f4f1e8] text-[#1d4ed8]">
              <SearchX size={28} />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-bold text-[#0f1b3a]">
              Pertanyaan Tidak Ditemukan
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#475569]">
              Belum ada FAQ yang cocok dengan kata kunci{' '}
              <strong className="text-[#14285c]">“{debouncedQuery || selectedKategori}”</strong>.
              Coba gunakan istilah umum atau pilih topik saran berikut:
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {suggestedKeywords.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => {
                    setSelectedKategori('semua');
                    setSearchInput(kw);
                  }}
                  className="btn-soft-gradient rounded-full px-3.5 py-1.5 text-xs font-semibold"
                >
                  #{kw}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="btn-primary-gradient mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold"
            >
              <RefreshCw size={14} />
              Tampilkan Semua FAQ
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {faqItems.map((item) => {
              const isOpen = openIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className={`card-serene overflow-hidden rounded-2xl transition ${
                    isOpen ? 'border-[#b7c9ec]' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition hover:bg-[#f4f7fc] sm:px-6"
                  >
                    <div>
                      <span className="inline-flex rounded-full bg-[#e8f0fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
                        {item.kategori}
                      </span>
                      <h3 className="mt-2.5 text-sm font-semibold leading-6 text-[#0f1b3a] sm:text-base">
                        {item.pertanyaan}
                      </h3>
                    </div>

                    <span
                      className={`mt-1 grid size-8 shrink-0 place-items-center rounded-xl transition-transform duration-300 ${
                        isOpen
                          ? 'btn-primary-gradient rotate-180'
                          : 'bg-[#edf2fb] text-[#1d4ed8]'
                      }`}
                    >
                      <ChevronDown size={17} />
                    </span>
                  </button>

                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="border-t border-[#e4e9f2] bg-[#f8f9fc] px-5 pb-6 pt-5 sm:px-6">
                        <p className="text-sm leading-7 text-[#334155]">{item.jawaban}</p>
                        {item.rujukan_dalil && (
                          <p className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#edf2fb] px-3 py-1.5 text-xs font-medium text-[#1e40af]">
                            <BookMarked size={13} />
                            Rujukan: {item.rujukan_dalil}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Halaman / Seksi Rujukan Kitab Fiqh & Regulasi */}
        <section id="rujukan" className="mt-20 scroll-mt-24">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                <Scale size={14} />
                Bibliografi &amp; Dasar Hukum
              </span>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                Rujukan Kitab Fiqh &amp; Regulasi Zakat
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#475569]">
              Seluruh materi edukasi dan rumus kalkulator bersumber dari kitab fiqh muktamad,
              Fatwa MUI, serta peraturan perundang-undangan RI.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {rujukanList.map((ruj) => (
              <article
                key={ruj.id}
                className="card-serene flex flex-col rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-[#b7c8eb]"
              >
                <span className="w-fit rounded-full bg-[#e8f0fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
                  {ruj.jenis}
                </span>
                <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-[#0f1b3a]">
                  {ruj.judul}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#1e40af]">{ruj.penulis}</p>
                <p className="mt-0.5 text-[11px] text-[#64748b]">{ruj.kode_rujukan}</p>
                <p className="mt-3 flex-1 text-xs leading-6 text-[#475569]">{ruj.ringkasan}</p>
              </article>
            ))}
          </div>
        </section>
      </BaseContainer>
    </>
  );
}
