import { formatThousands, parseCurrencyInput } from '../utils/currency.js';

export default function CurrencyInput({
  id,
  label,
  value,
  onChange,
  placeholder = '0',
  helperText,
  optional = false,
}) {
  const displayValue = formatThousands(value);

  const handleChange = (event) => {
    const numeric = parseCurrencyInput(event.target.value);
    onChange(numeric);
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text');
    onChange(parseCurrencyInput(pasted));
  };

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-[#152447]">
          {label}
        </label>
        {optional && (
          <span className="rounded-full bg-[#edf2fb] px-2.5 py-0.5 text-[11px] font-medium text-[#4f6282]">
            Opsional
          </span>
        )}
      </div>

      <div className="group flex items-center overflow-hidden rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] transition focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
        <span className="select-none border-r border-[#dde4f2] bg-[#f1f4fa] px-3.5 py-3 text-sm font-semibold text-[#1e3a8a]">
          Rp
        </span>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={displayValue}
          onChange={handleChange}
          onPaste={handlePaste}
          placeholder={placeholder}
          className="w-full bg-transparent px-3.5 py-3 text-sm font-medium text-[#0f1b3a] outline-none placeholder:text-[#94a3b8]"
        />
      </div>

      {helperText && (
        <p className="mt-1.5 text-xs leading-relaxed text-[#64748b]">{helperText}</p>
      )}
    </div>
  );
}
