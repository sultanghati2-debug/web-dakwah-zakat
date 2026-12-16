import {
  Compass,
  HandCoins,
  HeartHandshake,
  Home,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';

const iconMap = {
  'mustahik-fakir': Home,
  'mustahik-miskin': HandCoins,
  'mustahik-amil': ShieldCheck,
  'mustahik-mualaf': HeartHandshake,
  'mustahik-riqab': Users,
  'mustahik-gharimin': Scale,
  'mustahik-fisabilillah': Sparkles,
  'mustahik-ibnu-sabil': Compass,
};

export default function MustahikGrid({ items = [] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, idx) => {
        const Icon = iconMap[item.slug] || HeartHandshake;
        return (
          <article
            key={item.slug || item.id || idx}
            className="card-serene group flex flex-col rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[#b8c9ea]"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-[#e8f0fe] via-[#eef3fc] to-[#f5f2ea] text-[#1d4ed8] ring-1 ring-[#d1ddf3] transition group-hover:from-[#122454] group-hover:to-[#2563eb] group-hover:text-white">
                <Icon size={20} strokeWidth={1.85} />
              </span>
              <span className="rounded-full bg-[#edf2fb] px-2.5 py-0.5 text-xs font-semibold text-[#1e40af]">
                Asnaf {idx + 1}
              </span>
            </div>

            <h3 className="font-serif text-xl font-bold text-[#0f1b3a]">
              {item.judul}
            </h3>

            {item.isi_dalil_arab && (
              <p
                className="font-arabic mt-1.5 text-right text-base text-[#1e3a8a]"
                dir="rtl"
                lang="ar"
              >
                {item.slug === 'mustahik-fakir' ? 'لِلْفُقَرَاءِ' : item.isi_dalil_arab}
              </p>
            )}

            <p className="mt-2.5 flex-1 text-sm leading-6 text-[#475569]">
              {item.deskripsi}
            </p>

            <div className="mt-4 border-t border-[#e5eaf3] pt-2.5 text-[11px] font-medium text-[#64748b]">
              {item.sumber_rujukan || 'QS. At-Taubah: 60'}
            </div>
          </article>
        );
      })}
    </div>
  );
}
