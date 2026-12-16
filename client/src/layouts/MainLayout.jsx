import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CircleHelp,
  HeartHandshake,
  Home,
  Info,
  LogIn,
  LogOut,
  Menu,
  MoonStar,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { getUserInitials } from '../utils/user.js';
import { useAuth } from '../hooks/useAuth.js';

const navItems = [
  { to: '/', label: 'Beranda', desc: 'Ringkasan layanan & acuan nisab', icon: Home },
  { to: '/edukasi', label: 'Edukasi Fiqh', desc: 'Dalil shahih & 8 golongan mustahik', icon: BookOpen },
  { to: '/panduan-doa', label: 'Panduan & Doa', desc: 'Tata cara, niat & doa zakat', icon: HeartHandshake },
  { to: '/kalkulator', label: 'Kalkulator Zakat', desc: 'Penghasilan, Maal & Fitrah', icon: Calculator },
  { to: '/faq', label: 'FAQ & Rujukan', desc: 'Tanya jawab modern & kitab fiqh', icon: CircleHelp },
  { to: '/tentang', label: 'Tentang Platform', desc: 'Metodologi & status layanan', icon: Info },
];

export default function MainLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const isHome = pathname === '/';
  const isDetailPage = pathname.startsWith('/edukasi/');

  // Tutup drawer dengan tombol Escape
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLogout = async () => {
    setMenuOpen(false);
    await logout();
    navigate('/masuk', { replace: true });
  };

  const initials = getUserInitials(user?.nama_lengkap);

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f2ec] text-[#0f1b3a]">
      {/* Navbar Minimalis seperti Referensi — Bersih, Profil & Keluar */}
      <header className="sticky top-0 z-50 border-b border-[#e2ded4] bg-[#f6f4ee]/95 backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:px-6"
          aria-label="Navigasi utama"
        >
          {/* Kiri: Logo + Brand + Badge */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="group flex min-w-0 items-center gap-3"
            aria-label="Beranda Sakinah Zakat"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#080f24] via-[#11214e] to-[#1e3a8a] text-white shadow-sm ring-1 ring-[#3b82f6]/25">
              <MoonStar size={19} strokeWidth={1.9} />
            </span>
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <strong className="font-serif text-lg leading-none tracking-tight text-[#0f1b3a] sm:text-xl">
                  Sakinah <span className="text-[#2563eb]">Zakat</span>
                </strong>
                <span className="hidden items-center gap-1 rounded-full bg-[#e8f0fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8] md:inline-flex">
                  <Sparkles size={11} />
                  Acuan BAZNAS RI
                </span>
              </span>
              <small className="mt-0.5 hidden truncate text-[11px] font-medium text-[#64748b] sm:block">
                Platform Dakwah &amp; Kalkulator Zakat
              </small>
            </span>
          </Link>

          {/* Kanan: Profil + Tombol Keluar (atau Masuk) + Hamburger Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {isAuthenticated && user ? (
              <>
                <Link
                  to="/profil"
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center gap-2.5 rounded-xl px-2 py-1 transition hover:bg-[#eceae2]"
                  title="Buka halaman profil"
                >
                  <div className="hidden text-right md:block">
                    <span className="block max-w-[160px] truncate text-xs font-bold leading-tight text-[#0f1b3a]">
                      {user.nama_lengkap}
                    </span>
                    <span className="block text-[11px] font-medium text-[#2563eb]">
                      {user.username || 'Profil'} ({user.role || 'User'})
                    </span>
                  </div>
                  <span className="grid size-9 place-items-center rounded-full bg-[#e8f0fe] text-xs font-bold text-[#1d4ed8] ring-1 ring-[#c7dafc] transition group-hover:bg-[#dbeafe]">
                    {initials}
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden items-center gap-1.5 rounded-xl border border-[#fecdd3] bg-[#fff1f2] px-3 py-2 text-xs font-semibold text-[#be123c] transition hover:bg-[#ffe4e6] sm:inline-flex"
                  aria-label="Keluar dari akun"
                >
                  <LogOut size={14} />
                  Keluar
                </button>
              </>
            ) : (
              <Link
                to="/masuk"
                onClick={() => setMenuOpen(false)}
                className="btn-soft-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold"
              >
                <LogIn size={14} />
                Masuk
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="grid size-10 place-items-center rounded-xl border border-[#ddd9ce] bg-[#fbfaf6] text-[#0f1b3a] shadow-xs transition hover:border-[#c3d3f0] hover:bg-[#eef3fc] hover:text-[#1d4ed8]"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Slide-Over Navigation Drawer (Desktop & Mobile) */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <div
            className="fixed inset-0 bg-[#091024]/40 backdrop-blur-[2px] transition-opacity"
            onClick={() => setMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-xs flex-col border-l border-[#e2ded4] bg-[#f8f6f0] p-6 shadow-2xl sm:max-w-sm">
            <div className="flex items-center justify-between border-b border-[#e5e1d8] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#080f24] to-[#1e3a8a] text-white">
                  <MoonStar size={17} />
                </span>
                <div>
                  <p className="font-serif text-base font-bold leading-none text-[#0f1b3a]">
                    Menu Navigasi
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#64748b]">Sakinah Zakat</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Tutup menu"
                className="grid size-9 place-items-center rounded-xl border border-[#ddd9ce] bg-white text-[#475569] transition hover:text-[#0f1b3a]"
              >
                <X size={18} />
              </button>
            </div>

            {/* Ringkasan Akun di dalam Drawer */}
            {isAuthenticated && user ? (
              <Link
                to="/profil"
                onClick={() => setMenuOpen(false)}
                className="mt-4 flex items-center gap-3 rounded-2xl border border-[#d6dff0] bg-[#eef3fc] p-3.5 transition hover:border-[#b7c9ec]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#11214e] to-[#2563eb] text-xs font-bold text-white">
                  {initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-[#0f1b3a]">{user.nama_lengkap}</p>
                  <p className="truncate text-xs text-[#1d4ed8]">Lihat &amp; Edit Profil</p>
                </div>
                <User size={16} className="shrink-0 text-[#1d4ed8]" />
              </Link>
            ) : (
              <Link
                to="/masuk"
                onClick={() => setMenuOpen(false)}
                className="btn-primary-gradient mt-4 flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-xs font-semibold"
              >
                <LogIn size={16} />
                Masuk / Daftar Akun
              </Link>
            )}

            <div className="mt-5 flex-1 space-y-2 overflow-y-auto">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-start gap-3.5 rounded-2xl px-4 py-3 transition ${
                        isActive
                          ? 'bg-gradient-to-r from-[#11214e] via-[#1b3884] to-[#2554c2] text-white shadow-md'
                          : 'border border-transparent bg-[#fdfcfa] text-[#1e293b] hover:border-[#d2ddf2] hover:bg-[#eef3fc]'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span
                          className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl ${
                            isActive
                              ? 'bg-white/15 text-[#bfdbfe]'
                              : 'bg-[#e8f0fe] text-[#1d4ed8]'
                          }`}
                        >
                          <Icon size={18} />
                        </span>
                        <span>
                          <strong className="block text-sm font-semibold">{item.label}</strong>
                          <span
                            className={`mt-0.5 block text-xs ${
                              isActive ? 'text-[#cbd5e1]' : 'text-[#64748b]'
                            }`}
                          >
                            {item.desc}
                          </span>
                        </span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>

            {isAuthenticated && (
              <div className="mt-4 border-t border-[#e5e1d8] pt-4">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-[#fff1f2] px-4 py-2.5 text-xs font-bold text-[#be123c] transition hover:bg-[#ffe4e6]"
                >
                  <LogOut size={15} />
                  Keluar dari Akun
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Tombol Kembali ke Halaman Utama */}
      {!isHome && !isDetailPage && (
        <div className="no-print border-b border-[#1d3c8c]/35 bg-[#122456] px-5 py-3 sm:px-6">
          <div className="mx-auto max-w-6xl">
            <Link
              to="/"
              className="btn-warm-gradient inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold"
            >
              <ArrowLeft size={14} />
              Kembali ke Halaman Utama
            </Link>
          </div>
        </div>
      )}

      <main className="flex-1">{children}</main>

      <footer className="hero-serene islamic-pattern mt-20 border-t border-[#2563eb]/25 text-[#e2e8f0]">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-[#93c5fd] ring-1 ring-white/20">
                  <MoonStar size={20} />
                </span>
                <div>
                  <p className="font-serif text-xl font-bold text-white">Sakinah Zakat</p>
                  <p className="text-xs text-[#bfdbfe]">Platform Dakwah Digital &amp; Kalkulator Zakat</p>
                </div>
              </div>
              <p className="mt-4 max-w-md text-sm leading-6 text-[#cbd5e1]">
                Sarana edukasi fiqh zakat, panduan niat &amp; doa, serta kalkulator zakat presisi
                yang mengacu pada Fatwa MUI dan standar BAZNAS RI.
              </p>
              <p className="font-arabic mt-4 text-lg text-[#f3ebd8]" dir="rtl" lang="ar">
                خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيهِمْ بِهَا
              </p>
            </div>

            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#93c5fd]">
                Menu Utama
              </h2>
              <ul className="mt-3.5 space-y-2 text-sm text-[#cbd5e1]">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="transition hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#93c5fd]">
                Catatan Amanah
              </h2>
              <p className="mt-3.5 text-sm leading-6 text-[#cbd5e1]">
                Platform ini berfokus pada dakwah informasi, edukasi syariat, dan simulasi
                perhitungan mandiri tanpa memproses transaksi pembayaran. Salurkan zakat Anda
                melalui mustahik terdekat atau BAZNAS / LAZ resmi.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Sakinah Zakat — Berlandaskan Ilmu Syar‘i &amp; Kemanfaatan Umat</p>
            <p>Acuan Nisab: 85 gr Emas Murni • Kadar 2,5% • Fitrah 2,5 kg Beras</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
