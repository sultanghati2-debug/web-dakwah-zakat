import { BookMarked, Check, Copy } from 'lucide-react';
import { useState } from 'react';

export default function DalilCard({
  arab,
  latin,
  terjemahan,
  sumber,
  label = 'Dalil Al-Qur’an & Hadits',
  compact = false,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = [arab, latin, terjemahan, sumber ? `(${sumber})` : '']
      .filter(Boolean)
      .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  if (!arab && !terjemahan) return null;

  return (
    <div
      className={`card-dalil relative overflow-hidden rounded-2xl ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6eefc] px-3 py-1 text-[11px] font-semibold text-[#1d4ed8] sm:text-xs">
          <BookMarked size={13} />
          {label}
        </span>

        <button
          type="button"
          onClick={handleCopy}
          className="btn-soft-gradient inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium"
          aria-label="Salin teks dalil"
        >
          {copied ? <Check size={13} className="text-[#1d4ed8]" /> : <Copy size={13} />}
          {copied ? 'Tersalin' : 'Salin'}
        </button>
      </div>

      {arab && (
        <p
          className={`font-arabic text-right text-[#102048] ${
            compact ? 'text-[1.3rem] sm:text-2xl' : 'text-[1.4rem] sm:text-[1.75rem]'
          }`}
          dir="rtl"
          lang="ar"
        >
          {arab}
        </p>
      )}

      {latin && (
        <p className="mt-4 text-[13px] italic leading-7 text-[#52627c] sm:text-sm">
          {latin}
        </p>
      )}

      {terjemahan && (
        <p className="mt-3.5 border-l-2 border-[#3b67c9] pl-4 text-sm leading-7 text-[#253657]">
          “{terjemahan}”
        </p>
      )}

      {sumber && (
        <p className="mt-4 text-xs font-medium text-[#4f6282]">
          Rujukan: {sumber}
        </p>
      )}
    </div>
  );
}
