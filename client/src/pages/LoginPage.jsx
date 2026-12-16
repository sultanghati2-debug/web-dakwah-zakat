import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  User,
  UserPlus,
} from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import { useAuth } from '../hooks/useAuth.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState('login'); // login | register
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [namaLengkap, setNamaLengkap] = useState('');
  const [username, setUsername] = useState('');
  const [noTelepon, setNoTelepon] = useState('');
  const [kota, setKota] = useState('');

  const fillDemoAccount = () => {
    setMode('login');
    setEmail('zahra@sakinahzakat.id');
    setPassword('Password123!');
    setError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({
          nama_lengkap: namaLengkap,
          username,
          email,
          password,
          no_telepon: noTelepon,
          kota,
        });
      }
      navigate('/profil', { replace: true });
    } catch (err) {
      const apiMsg =
        err?.response?.data?.errors?.[0]?.message ||
        err?.response?.data?.message ||
        'Gagal terhubung ke server. Pastikan backend berjalan.';
      setError(apiMsg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="hero-serene islamic-pattern py-12 text-white md:py-16">
        <BaseContainer className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#93c5fd]/25 bg-white/8 px-3.5 py-1 text-xs font-semibold text-[#bfdbfe]">
            <Sparkles size={14} />
            Akun &amp; Profil Sakinah Zakat
          </span>
          <h1 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
            {mode === 'login' ? 'Masuk ke Akun Anda' : 'Buat Akun Baru'}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#cbd5e1]">
            Kelola informasi profil dasar, preferensi zakat utama, dan keamanan akun Anda secara
            mudah.
          </p>
        </BaseContainer>
      </section>

      <BaseContainer className="py-12 md:py-14">
        <div className="card-serene mx-auto max-w-lg rounded-3xl p-6 sm:p-8">
          {/* Tab Masuk / Daftar */}
          <div className="mb-7 grid grid-cols-2 gap-1.5 rounded-2xl border border-[#dce2ee] bg-[#edf0f7] p-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition sm:text-sm ${
                mode === 'login'
                  ? 'btn-primary-gradient'
                  : 'text-[#475569] hover:text-[#14285c]'
              }`}
            >
              <LogIn size={16} />
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold transition sm:text-sm ${
                mode === 'register'
                  ? 'btn-primary-gradient'
                  : 'text-[#475569] hover:text-[#14285c]'
              }`}
            >
              <UserPlus size={16} />
              Daftar Akun
            </button>
          </div>

          {error && (
            <div className="mb-5 rounded-2xl border border-[#fecdd3] bg-[#fff1f2] px-4 py-3 text-xs font-medium text-[#be123c] sm:text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label htmlFor="reg-nama" className="mb-1.5 block text-xs font-semibold text-[#152447] sm:text-sm">
                    Nama Lengkap
                  </label>
                  <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
                    <User size={16} className="text-[#64748b]" />
                    <input
                      id="reg-nama"
                      type="text"
                      required
                      value={namaLengkap}
                      onChange={(e) => setNamaLengkap(e.target.value)}
                      placeholder="Contoh: Nur Fazriah Azzahra"
                      className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="reg-username" className="mb-1.5 block text-xs font-semibold text-[#152447] sm:text-sm">
                      Nama Panggilan
                    </label>
                    <input
                      id="reg-username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Zahra"
                      className="w-full rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 py-3 text-sm text-[#0f1b3a] outline-none focus:border-[#2563eb] focus:ring-2 focus:ring-[#2563eb]/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-kota" className="mb-1.5 block text-xs font-semibold text-[#152447] sm:text-sm">
                      Kota / Domisili
                    </label>
                    <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
                      <MapPin size={15} className="text-[#64748b]" />
                      <input
                        id="reg-kota"
                        type="text"
                        value={kota}
                        onChange={(e) => setKota(e.target.value)}
                        placeholder="Jakarta"
                        className="w-full bg-transparent px-2.5 py-3 text-sm text-[#0f1b3a] outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="reg-telp" className="mb-1.5 block text-xs font-semibold text-[#152447] sm:text-sm">
                    Nomor Telepon / WhatsApp (Opsional)
                  </label>
                  <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
                    <Phone size={15} className="text-[#64748b]" />
                    <input
                      id="reg-telp"
                      type="tel"
                      value={noTelepon}
                      onChange={(e) => setNoTelepon(e.target.value)}
                      placeholder="0812-xxxx-xxxx"
                      className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold text-[#152447] sm:text-sm">
                Alamat Email
              </label>
              <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
                <Mail size={16} className="text-[#64748b]" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="auth-password" className="mb-1.5 block text-xs font-semibold text-[#152447] sm:text-sm">
                Kata Sandi
              </label>
              <div className="flex items-center rounded-xl border border-[#cfd9ec] bg-[#fdfcfa] px-3.5 focus-within:border-[#2563eb] focus-within:ring-2 focus-within:ring-[#2563eb]/20">
                <Lock size={16} className="text-[#64748b]" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#0f1b3a] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="p-1 text-[#64748b] hover:text-[#0f1b3a]"
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary-gradient mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold disabled:opacity-60"
            >
              {mode === 'login' ? <LogIn size={17} /> : <UserPlus size={17} />}
              {submitting
                ? 'Memproses...'
                : mode === 'login'
                  ? 'Masuk ke Akun'
                  : 'Daftar & Masuk'}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-6 rounded-2xl border border-[#dbe2f0] bg-[#f3f6fb] p-4 text-center">
              <p className="text-xs text-[#475569]">
                Ingin mencoba langsung halaman Profil &amp; Logout?
              </p>
              <button
                type="button"
                onClick={fillDemoAccount}
                className="btn-soft-gradient mt-2.5 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
              >
                <Sparkles size={14} />
                Isi Akun Demo (Nur Fazriah Azzahra)
              </button>
            </div>
          )}
        </div>
      </BaseContainer>
    </>
  );
}
