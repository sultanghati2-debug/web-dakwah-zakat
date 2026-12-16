import { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  HandHeart,
  HeartHandshake,
  RefreshCw,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import AudioDoaPlayer from '../components/AudioDoaPlayer.jsx';
import BaseContainer from '../components/BaseContainer.jsx';
import ToastNotification from '../components/ToastNotification.jsx';
import { useToast } from '../hooks/useToast.js';
import { panduanService } from '../services/api.js';

const stepLabels = ['Niat', 'Hitung', 'Salurkan', 'Akad & Doa'];

export default function PanduanDoaPage() {
  const [tataCara, setTataCara] = useState([]);
  const [niatList, setNiatList] = useState([]);
  const [doaList, setDoaList] = useState([]);
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState('niat'); // niat | doa
  const [copiedId, setCopiedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);
  const { toast, showToast, hideToast } = useToast();

  useEffect(() => {
    let active = true;
    Promise.all([
      panduanService.getAll('tata_cara'),
      panduanService.getNiat(),
      panduanService.getDoa(),
    ])
      .then(([allRes, niatRes, doaRes]) => {
        if (!active) return;
        setTataCara(allRes.data?.items || []);
        setNiatList(niatRes.data?.items || []);
        setDoaList(doaRes.data?.items || []);
        setError('');
      })
      .catch(() => {
        if (active) {
          setError('Gagal memuat data panduan & doa. Pastikan server backend aktif.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const fetchPanduan = () => {
    setLoading(true);
    setError('');
    setReloadTick((prev) => prev + 1);
  };

  const handleCopyDoa = async (item) => {
    const formatted = [
      item.judul,
      '',
      item.teks_arab,
      item.teks_latin,
      `Artinya: "${item.arti}"`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(item.id);
      showToast(`"${item.judul}" berhasil disalin ke clipboard`);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast('Gagal menyalin otomatis. Silakan salin teks secara manual.', 'error');
    }
  };

  const currentStepItem = tataCara[activeStep] || null;
  const activeCards = activeTab === 'niat' ? niatList : doaList;

  return (
    <>
      <section className="hero-serene islamic-pattern py-12 text-white md:py-16">
        <BaseContainer>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#93c5fd]/25 bg-white/8 px-3.5 py-1 text-xs font-semibold text-[#bfdbfe]">
            <HeartHandshake size={14} />
            Panduan Ibadah, Niat &amp; Doa
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-[1.9rem] font-bold leading-snug sm:text-4xl md:text-5xl">
            Tata Cara Penyaluran, Niat Zakat &amp; Doa Mustahik
          </h1>
          <p className="mt-3.5 max-w-2xl text-sm leading-7 text-[#cbd5e1] sm:text-base">
            Ikuti alur penyaluran zakat yang syar‘i, lafalkan niat sesuai jenis zakat, serta baca
            doa muzaki dan mustahik lengkap dengan fitur salin teks dan audio pelafalan.
          </p>
        </BaseContainer>
      </section>

      <BaseContainer className="py-12 md:py-14">
        {error && (
          <div className="card-serene mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-[#e6d5b8] bg-[#fbf8f2] p-5 sm:flex-row sm:items-center">
            <p className="text-sm text-[#8a5a19]">{error}</p>
            <button
              type="button"
              onClick={fetchPanduan}
              className="btn-soft-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
            >
              <RefreshCw size={14} />
              Coba Lagi
            </button>
          </div>
        )}

        {/* Stepper Visual Tata Cara Penyaluran Zakat */}
        <section className="card-serene rounded-3xl p-6 sm:p-8">
          <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                Alur Syar‘i Penyaluran
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                4 Langkah Menunaikan Zakat
              </h2>
            </div>
            <p className="text-xs text-[#64748b]">Pilih tiap langkah untuk melihat adab &amp; dalilnya</p>
          </div>

          {/* Stepper Indicator */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5">
            {stepLabels.map((label, idx) => {
              const isActive = idx === activeStep;
              const isDone = idx < activeStep;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-left transition sm:gap-3 sm:px-4 sm:py-3.5 ${
                    isActive
                      ? 'btn-primary-gradient'
                      : 'border border-[#dce2ee] bg-[#f3f6fb] text-[#334155] hover:border-[#b7c9ec] hover:bg-[#e9effa]'
                  }`}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold sm:size-8 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : isDone
                          ? 'bg-[#dbeafe] text-[#1d4ed8]'
                          : 'bg-white text-[#475569] ring-1 ring-[#d2dcf0]'
                    }`}
                  >
                    {isDone ? <CheckCircle2 size={15} /> : idx + 1}
                  </span>
                  <span className="text-xs font-semibold sm:text-sm">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Detail Step Aktif */}
          {loading ? (
            <div className="mt-7 h-40 animate-pulse rounded-2xl bg-[#e3e8f2]" />
          ) : currentStepItem ? (
            <div className="card-dalil mt-7 rounded-2xl p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-xl font-bold text-[#0f1b3a] sm:text-2xl">
                  {currentStepItem.judul}
                </h3>
                <span className="rounded-full bg-[#e6eefc] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                  Tahap {activeStep + 1} dari 4
                </span>
              </div>

              {currentStepItem.teks_arab && (
                <p
                  className="font-arabic mt-5 text-right text-xl text-[#102048] sm:text-2xl"
                  dir="rtl"
                  lang="ar"
                >
                  {currentStepItem.teks_arab}
                </p>
              )}
              {currentStepItem.teks_latin && (
                <p className="mt-3 text-sm italic leading-7 text-[#52627c]">
                  {currentStepItem.teks_latin}
                </p>
              )}
              {currentStepItem.arti && (
                <p className="mt-2.5 text-sm leading-7 text-[#253657]">“{currentStepItem.arti}”</p>
              )}

              {currentStepItem.adab_catatan && (
                <div className="mt-5 rounded-xl border border-[#dbe2f0] bg-white/85 p-4 text-sm leading-7 text-[#334155]">
                  <strong className="text-[#14285c]">Adab &amp; Catatan: </strong>
                  {currentStepItem.adab_catatan}
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="btn-soft-gradient rounded-xl px-4 py-2.5 text-xs font-semibold disabled:opacity-40"
                >
                  Sebelumnya
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStep((prev) => Math.min(Math.max(0, tataCara.length - 1), prev + 1))
                  }
                  disabled={activeStep >= tataCara.length - 1}
                  className="btn-primary-gradient rounded-xl px-4 py-2.5 text-xs font-semibold disabled:opacity-40"
                >
                  Berikutnya
                </button>
              </div>
            </div>
          ) : null}
        </section>

        {/* Tab Selector Niat vs Doa */}
        <section className="mt-16">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                Bacaan Zakat Tervalidasi
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0f1b3a] sm:text-3xl">
                Kartu Niat &amp; Kumpulan Doa
              </h2>
            </div>

            <div className="grid grid-cols-2 rounded-2xl border border-[#dce2ee] bg-[#edf0f7] p-1.5 sm:inline-flex">
              <button
                type="button"
                onClick={() => setActiveTab('niat')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  activeTab === 'niat'
                    ? 'btn-primary-gradient'
                    : 'text-[#475569] hover:text-[#14285c]'
                }`}
              >
                <ScrollText size={15} />
                Niat ({niatList.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('doa')}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                  activeTab === 'doa'
                    ? 'btn-primary-gradient'
                    : 'text-[#475569] hover:text-[#14285c]'
                }`}
              >
                <HandHeart size={15} />
                Doa ({doaList.length})
              </button>
            </div>
          </div>

          {loading ? (
            <div className="grid gap-6 md:grid-cols-2">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-64 animate-pulse rounded-3xl bg-[#e3e8f2]" />
              ))}
            </div>
          ) : (
            <div className="grid gap-7 md:grid-cols-2">
              {activeCards.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <article
                    key={item.id || item.slug}
                    className="card-serene flex flex-col justify-between rounded-3xl p-6 sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8f0fe] px-3 py-1 text-[11px] font-semibold text-[#1d4ed8] sm:text-xs">
                          <Sparkles size={13} />
                          {item.sub_jenis || (activeTab === 'niat' ? 'Niat Zakat' : 'Doa Zakat')}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleCopyDoa(item)}
                          className="btn-soft-gradient inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
                        >
                          {isCopied ? (
                            <Check size={14} className="text-[#1d4ed8]" />
                          ) : (
                            <Copy size={14} />
                          )}
                          {isCopied ? 'Tersalin' : 'Salin Doa'}
                        </button>
                      </div>

                      <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-[#0f1b3a] sm:text-2xl">
                        {item.judul}
                      </h3>

                      <div className="card-dalil mt-5 rounded-2xl p-5 sm:p-6">
                        <p
                          className="font-arabic text-right text-[1.35rem] text-[#102048] sm:text-[1.65rem]"
                          dir="rtl"
                          lang="ar"
                        >
                          {item.teks_arab}
                        </p>
                        <p className="mt-4 text-[13px] italic leading-7 text-[#52627c] sm:text-sm">
                          {item.teks_latin}
                        </p>
                        <p className="mt-3 border-l-2 border-[#3b67c9] pl-3.5 text-sm leading-7 text-[#253657]">
                          “{item.arti}”
                        </p>
                      </div>

                      {item.adab_catatan && (
                        <p className="mt-5 text-xs leading-6 text-[#475569]">
                          <strong className="text-[#14285c]">Catatan Adab: </strong>
                          {item.adab_catatan}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 pt-1">
                      <AudioDoaPlayer
                        audioUrl={item.audio_url}
                        teksArab={item.teks_arab}
                        teksLatin={item.teks_latin}
                        judul={item.judul}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </BaseContainer>

      <ToastNotification toast={toast} onClose={hideToast} />
    </>
  );
}
