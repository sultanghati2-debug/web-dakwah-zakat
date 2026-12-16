import { CheckCircle2, Info, X } from 'lucide-react';

export default function ToastNotification({ toast, onClose }) {
  if (!toast) return null;

  const isSuccess = toast.type !== 'error';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-[#93c5fd]/30 bg-gradient-to-r from-[#0c1633] via-[#152a61] to-[#1e3e94] px-4 py-3 text-sm font-medium text-[#f8fafc] shadow-xl"
    >
      {isSuccess ? (
        <CheckCircle2 size={18} className="shrink-0 text-[#93c5fd]" />
      ) : (
        <Info size={18} className="shrink-0 text-[#fcd34d]" />
      )}
      <span className="leading-snug">{toast.message}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="ml-1 rounded-lg p-1 text-white/75 transition hover:bg-white/10 hover:text-white"
          aria-label="Tutup notifikasi"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
