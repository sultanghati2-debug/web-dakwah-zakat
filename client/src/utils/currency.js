/**
 * Format angka integer ke format mata uang Rupiah (IDR), contoh: "Rp 1.400.000"
 */
export function formatIDR(amount) {
  const num = Math.round(Number(amount) || 0);
  return `Rp ${num.toLocaleString('id-ID')}`;
}

/**
 * Format angka tanpa prefix Rp, contoh: "1.400.000" (untuk input field masking)
 */
export function formatThousands(amount) {
  const num = Math.round(Number(amount) || 0);
  if (num === 0) return '';
  return num.toLocaleString('id-ID');
}

/**
 * Mengambil seluruh digit numerik dari string input (aman untuk copy-paste "Rp 10.000.000", "10,000,000", maupun backspace)
 */
export function parseCurrencyInput(rawValue) {
  if (typeof rawValue === 'number') {
    return Number.isFinite(rawValue) && rawValue > 0 ? Math.round(rawValue) : 0;
  }
  const digits = String(rawValue || '').replace(/[^\d]/g, '');
  if (!digits) return 0;
  const parsed = Number.parseInt(digits.slice(0, 15), 10);
  return Number.isFinite(parsed) ? parsed : 0;
}
