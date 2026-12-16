import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Phone,
  Save,
  ShieldCheck,
  User,
} from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import ToastNotification from '../components/ToastNotification.jsx';
import { getUserInitials } from '../utils/user.js';
import { useAuth } from '../hooks/useAuth.js';
import { useToast } from '../hooks/useToast.js';

const preferensiOptions = [
  { value: 'penghasilan', label: 'Zakat Penghasilan (Profesi)' },
  { value: 'maal', label: 'Zakat Maal (Harta Simpanan)' },
  { value: 'fitrah', label: 'Zakat Fitrah (Ramadhan)' },
];

function BasicProfileForm({ user, updateProfile, showToast }) {
  const [namaLengkap, setNamaLengkap] = useState(user.nama_lengkap || '');
  const [username, setUsername] = useState(user.username || '');
  const [noTelepon, setNoTelepon] = useState(user.no_telepon || '');
  const [kota, setKota] = useState(user.kota || '');
  const [bio, setBio] = useState(user.bio || '');
  const [preferensiZakat, setPreferensiZakat] = useState(user.preferensi_zakat || 'penghasilan');
  const [savingProfile, setSavingProfile] = useState(false);

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    setSavingProfile(true);
    try {
      await updateProfile({
        nama_lengkap: namaLengkap,
        username,
        no_telepon: noTelepon,
        kota,
        bio,
        preferensi_zakat: preferensiZakat,
      });
      showToast('Informasi profil berhasil disimpan');
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.[0]?.message ||
        err?.response?.data?.message ||
        'Gagal memperbarui profil';
      showToast(msg, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <form onSubmit={handleSaveProfile} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="prof-nama" className="mb-1.5 block text-sm font-semibold text-[#152447]">
            Nama Lengkap
          </label>
          <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
            <User size={16} className="text-[#64748b]" />
            <input
              id="prof-nama"
              type="text"
              required
              value={namaLengkap}
              onChange={(e) => setNamaLengkap(e.target.value)}
              className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="prof-username" className="mb-1.5 block text-sm font-semibold text-[#152447]">
            Nama Panggilan
          </label>
          <input
            id="prof-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Contoh: Zahra"
            className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-3 text-sm text-[#0f1b3a] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
          />
        </div>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="prof-email" className="text-sm font-semibold text-[#152447]">
            Alamat Email
          </label>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f0fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
            <CheckCircle2 size={11} />
            Aktif
          </span>
        </div>
        <div className="flex items-center rounded-xl border border-[#dfe5f0] bg-[#f2f4f8] px-3.5">
          <Mail size={16} className="text-[#64748b]" />
          <input
            id="prof-email"
            type="email"
            value={user.email}
            disabled
            className="w-full cursor-not-allowed bg-transparent px-3 py-3 text-sm text-[#64748b] outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="prof-telp" className="mb-1.5 block text-sm font-semibold text-[#152447]">
            Nomor Telepon / WhatsApp
          </label>
          <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
            <Phone size={15} className="text-[#64748b]" />
            <input
              id="prof-telp"
              type="tel"
              value={noTelepon}
              onChange={(e) => setNoTelepon(e.target.value)}
              placeholder="0812-xxxx-xxxx"
              className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="prof-kota" className="mb-1.5 block text-sm font-semibold text-[#152447]">
            Kota / Domisili
          </label>
          <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
            <MapPin size={15} className="text-[#64748b]" />
            <input
              id="prof-kota"
              type="text"
              value={kota}
              onChange={(e) => setKota(e.target.value)}
              placeholder="Jakarta Selatan"
              className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="prof-pref" className="mb-1.5 block text-sm font-semibold text-[#152447]">
          Preferensi Zakat Utama
        </label>
        <select
          id="prof-pref"
          value={preferensiZakat}
          onChange={(e) => setPreferensiZakat(e.target.value)}
          className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-3 text-sm text-[#0f1b3a] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
        >
          {preferensiOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="prof-bio" className="mb-1.5 block text-sm font-semibold text-[#152447]">
          Catatan / Bio Singkat
        </label>
        <textarea
          id="prof-bio"
          rows={3}
          maxLength={400}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tuliskan catatan singkat mengenai profil atau niat ibadah zakat Anda..."
          className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-3 text-sm leading-6 text-[#0f1b3a] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={savingProfile}
          className="btn-primary-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60 sm:w-auto"
        >
          <Save size={16} />
          {savingProfile ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>
    </form>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, initializing, updateProfile, changePassword, logout } = useAuth();
  const { toast, showToast, hideToast } = useToast();

  // Password form state
  const [passwordLama, setPasswordLama] = useState('');
  const [passwordBaru, setPasswordBaru] = useState('');
  const [konfirmasiPassword, setKonfirmasiPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  const handleChangePassword = async (event) => {
    event.preventDefault();
    setPasswordError('');

    if (passwordBaru.length < 6) {
      setPasswordError('Kata sandi baru minimal 6 karakter.');
      return;
    }
    if (passwordBaru !== konfirmasiPassword) {
      setPasswordError('Konfirmasi kata sandi baru tidak cocok.');
      return;
    }

    setSavingPassword(true);
    try {
      await changePassword({
        password_lama: passwordLama,
        password_baru: passwordBaru,
      });
      setPasswordLama('');
      setPasswordBaru('');
      setKonfirmasiPassword('');
      showToast('Kata sandi akun berhasil diperbarui');
    } catch (err) {
      const msg =
        err?.response?.data?.errors?.[0]?.message ||
        err?.response?.data?.message ||
        'Gagal mengubah kata sandi';
      setPasswordError(msg);
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/masuk', { replace: true });
  };

  if (initializing) {
    return (
      <BaseContainer className="py-12">
        <div className="h-64 animate-pulse rounded-3xl bg-[#e3e8f2]" />
      </BaseContainer>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <BaseContainer className="py-16">
        <div className="card-serene mx-auto max-w-lg rounded-3xl p-8 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#e8f0fe] text-[#1d4ed8]">
            <User size={26} />
          </span>
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#0f1b3a]">
            Anda Belum Masuk ke Akun
          </h1>
          <p className="mt-2.5 text-sm leading-6 text-[#475569]">
            Silakan masuk atau daftar terlebih dahulu untuk melihat dan mengelola halaman profil
            Anda.
          </p>
          <Link
            to="/masuk"
            className="btn-primary-gradient mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold"
          >
            <LogIn size={16} />
            Masuk / Daftar Sekarang
          </Link>
        </div>
      </BaseContainer>
    );
  }

  const initials = getUserInitials(user.nama_lengkap);
  const memberSince = user.created_at
    ? new Date(user.created_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '-';

  return (
    <>
      {/* Profile Hero Banner */}
      <section className="hero-serene islamic-pattern py-12 text-white md:py-16">
        <BaseContainer>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#e8f0fe] to-[#bfdbfe] font-serif text-2xl font-bold text-[#102048] shadow-lg ring-2 ring-white/30 sm:size-20 sm:text-3xl">
                {initials}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-[#93c5fd]/30 bg-white/10 px-3 py-0.5 text-xs font-semibold text-[#bfdbfe]">
                    <ShieldCheck size={13} />
                    {user.role || 'User'}
                  </span>
                  {user.username && (
                    <span className="text-xs font-medium text-[#cbd5e1]">@{user.username}</span>
                  )}
                </div>
                <h1 className="mt-2 font-serif text-2xl font-bold sm:text-4xl">
                  {user.nama_lengkap}
                </h1>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#cbd5e1] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={14} />
                    {user.email}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={14} />
                    Bergabung {memberSince}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-xl border border-[#fda4af]/35 bg-[#ffe4e6]/95 px-4 py-2.5 text-xs font-bold text-[#be123c] shadow-sm transition hover:bg-white sm:text-sm"
            >
              <LogOut size={16} />
              Keluar
            </button>
          </div>
        </BaseContainer>
      </section>

      {/* Main Profile Content */}
      <BaseContainer className="py-12 md:py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Kolom Kiri: Form Informasi Profil Dasar */}
          <div className="card-serene rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                Informasi Dasar
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#0f1b3a]">
                Data Profil Pengguna
              </h2>
              <p className="mt-1 text-xs text-[#64748b]">
                Perbarui nama, domisili, nomor telepon, dan preferensi zakat utama Anda.
              </p>
            </div>

            <BasicProfileForm
              key={user.updated_at || user.id}
              user={user}
              updateProfile={updateProfile}
              showToast={showToast}
            />
          </div>

          {/* Kolom Kanan: Keamanan Kata Sandi + Sesi Keluar */}
          <div className="space-y-7 lg:col-span-5">
            <div className="card-serene rounded-3xl p-6 sm:p-7">
              <div className="mb-5 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563eb]">
                    Keamanan
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-bold text-[#0f1b3a]">
                    Ganti Kata Sandi
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPasswords((prev) => !prev)}
                  className="btn-soft-gradient inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold"
                >
                  {showPasswords ? <EyeOff size={14} /> : <Eye size={14} />}
                  {showPasswords ? 'Sembunyikan' : 'Lihat'}
                </button>
              </div>

              {passwordError && (
                <div className="mb-4 rounded-xl border border-[#fecdd3] bg-[#fff1f2] px-3.5 py-2.5 text-xs font-medium text-[#be123c]">
                  {passwordError}
                </div>
              )}

              <form onSubmit={handleChangePassword} className="space-y-4">
                <div>
                  <label htmlFor="pw-old" className="mb-1.5 block text-xs font-semibold text-[#152447]">
                    Kata Sandi Saat Ini
                  </label>
                  <input
                    id="pw-old"
                    type={showPasswords ? 'text' : 'password'}
                    required
                    value={passwordLama}
                    onChange={(e) => setPasswordLama(e.target.value)}
                    className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-2.5 text-sm text-[#0f1b3a] outline-none focus:border-[#2563eb]"
                  />
                </div>
                <div>
                  <label htmlFor="pw-new" className="mb-1.5 block text-xs font-semibold text-[#152447]">
                    Kata Sandi Baru
                  </label>
                  <input
                    id="pw-new"
                    type={showPasswords ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={passwordBaru}
                    onChange={(e) => setPasswordBaru(e.target.value)}
                    placeholder="Minimal 6 karakter"
                    className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-2.5 text-sm text-[#0f1b3a] outline-none focus:border-[#2563eb]"
                  />
                </div>
                <div>
                  <label htmlFor="pw-confirm" className="mb-1.5 block text-xs font-semibold text-[#152447]">
                    Konfirmasi Kata Sandi Baru
                  </label>
                  <input
                    id="pw-confirm"
                    type={showPasswords ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={konfirmasiPassword}
                    onChange={(e) => setKonfirmasiPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-2.5 text-sm text-[#0f1b3a] outline-none focus:border-[#2563eb]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingPassword}
                  className="btn-soft-gradient mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold disabled:opacity-60"
                >
                  <KeyRound size={15} />
                  {savingPassword ? 'Memperbarui...' : 'Perbarui Kata Sandi'}
                </button>
              </form>
            </div>

            {/* Kartu Sesi & Keluar */}
            <div className="card-serene rounded-3xl p-6 sm:p-7">
              <h2 className="font-serif text-xl font-bold text-[#0f1b3a]">Sesi Akun</h2>
              <p className="mt-2 text-xs leading-6 text-[#475569]">
                Keluar dari perangkat ini untuk mengakhiri sesi akun Anda secara aman. Anda dapat
                masuk kembali kapan saja menggunakan email dan kata sandi Anda.
              </p>
              <button
                type="button"
                onClick={handleLogout}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-xs font-bold text-[#be123c] transition hover:bg-[#ffe4e6]"
              >
                <LogOut size={16} />
                Keluar dari Akun
              </button>
            </div>
          </div>
        </div>
      </BaseContainer>

      <ToastNotification toast={toast} onClose={hideToast} />
    </>
  );
}
