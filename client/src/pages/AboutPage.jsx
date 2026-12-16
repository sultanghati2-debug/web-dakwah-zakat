import { useEffect, useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  RefreshCw,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import { healthService } from '../services/api.js';

export default function AboutPage() {
  const [health, setHealth] = useState(null);
  const [checking, setChecking] = useState(true);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;
    healthService
      .check()
      .then((res) => {
        if (active) setHealth(res);
      })
      .catch(() => {
        if (active) setHealth(null);
      })
      .finally(() => {
        if (active) setChecking(false);
      });
    return () => {
      active = false;
    };
  }, [reloadTick]);

  const checkHealth = () => {
    setChecking(true);
    setReloadTick((prev) => prev + 1);
  };

  return (
    <BaseContainer className="py-12 md:py-14">
      <div className="card-serene rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3.5">
          <span className="btn-primary-gradient grid size-12 place-items-center rounded-2xl text-white">
            <ShieldCheck size={24} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
              Tentang Platform
            </p>
            <h1 className="font-serif text-2xl font-bold text-[#0f1b3a] sm:text-4xl">
              Sakinah Zakat — Dakwah Digital &amp; Kalkulator Zakat
            </h1>
          </div>
        </div>

        <p className="mt-6 text-sm leading-8 text-[#475569] sm:text-base">
          Sakinah Zakat adalah platform dakwah digital berbasis web yang dirancang untuk memudahkan
          umat Islam mempelajari fiqh zakat secara jernih, melafalkan niat dan doa dengan tenang,
          serta menghitung kewajiban zakat penghasilan, zakat maal, dan zakat fitrah secara presisi.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#dfe5f0] bg-[#f5f7fc] p-5">
            <BookOpen size={20} className="text-[#1d4ed8]" />
            <h2 className="mt-3 font-serif text-lg font-bold text-[#0f1b3a]">Berbasis Dalil</h2>
            <p className="mt-1.5 text-xs leading-6 text-[#475569]">
              Menyajikan naskah Arab berharakat, transliterasi Latin, dan terjemahan resmi Kemenag
              RI beserta rujukan kitab muktamad.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dfe5f0] bg-[#f5f7fc] p-5">
            <Scale size={20} className="text-[#1d4ed8]" />
            <h2 className="mt-3 font-serif text-lg font-bold text-[#0f1b3a]">Standar MUI &amp; BAZNAS</h2>
            <p className="mt-1.5 text-xs leading-6 text-[#475569]">
              Formula kalkulasi menggunakan acuan 85 gram emas murni, kadar 2,5%, dan takaran 2,5 kg
              / 3,5 liter beras dengan pembulatan Rupiah presisi.
            </p>
          </div>
          <div className="rounded-2xl border border-[#dfe5f0] bg-[#f5f7fc] p-5">
            <Calculator size={20} className="text-[#1d4ed8]" />
            <h2 className="mt-3 font-serif text-lg font-bold text-[#0f1b3a]">Privasi Penuh</h2>
            <p className="mt-1.5 text-xs leading-6 text-[#475569]">
              Angka harta dan penghasilan yang Anda masukkan di kalkulator tidak pernah disimpan di
              database maupun disalahgunakan.
            </p>
          </div>
        </div>

        {/* Status Konektivitas API */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dbe2f0] bg-[#f2f5fb] px-5 py-4">
          <div className="flex items-center gap-2.5 text-sm">
            <CheckCircle2
              size={18}
              className={health?.success ? 'text-[#2563eb]' : 'text-[#b45309]'}
            />
            {checking ? (
              <span className="text-[#64748b]">Memeriksa status layanan backend...</span>
            ) : health?.success ? (
              <span className="font-medium text-[#152d6b]">
                Layanan API &amp; PostgreSQL aktif ({health.data?.status})
              </span>
            ) : (
              <span className="font-medium text-[#92400e]">
                Backend belum terjangkau — silakan jalankan server Express
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={checkHealth}
            disabled={checking}
            className="btn-soft-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold disabled:opacity-50"
          >
            <RefreshCw size={14} className={checking ? 'animate-spin' : ''} />
            Cek Koneksi API
          </button>
        </div>
      </div>
    </BaseContainer>
  );
}
