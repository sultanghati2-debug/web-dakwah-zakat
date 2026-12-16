import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Calculator, HeartHandshake } from 'lucide-react';
import BaseContainer from '../components/BaseContainer.jsx';
import DalilCard from '../components/DalilCard.jsx';
import { edukasiService } from '../services/api.js';

export default function EdukasiDetailPage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadDetail = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await edukasiService.getBySlug(slug);
        if (active) setArticle(res.data);
      } catch {
        if (active) setError('Materi edukasi tidak ditemukan atau server belum dapat dijangkau.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadDetail();
    return () => {
      active = false;
    };
  }, [slug]);

  return (
    <BaseContainer className="py-12 md:py-14">
      <Link
        to="/edukasi"
        className="btn-soft-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
      >
        <ArrowLeft size={15} />
        Kembali ke Ensiklopedia Fiqh
      </Link>

      {loading ? (
        <div className="mt-6 h-80 animate-pulse rounded-3xl bg-[#e3e8f2]" />
      ) : error || !article ? (
        <div className="card-serene mt-6 rounded-3xl p-8 text-center">
          <BookOpen className="mx-auto text-[#64748b]" size={36} />
          <h1 className="mt-4 font-serif text-2xl font-bold text-[#0f1b3a]">
            Materi Tidak Ditemukan
          </h1>
          <p className="mt-2 text-sm text-[#475569]">{error}</p>
        </div>
      ) : (
        <article className="card-serene mt-6 rounded-3xl p-6 sm:p-10">
          <span className="inline-flex rounded-full bg-[#e8f0fe] px-3.5 py-1 text-xs font-semibold text-[#1d4ed8]">
            {article.kategori}
          </span>

          <h1 className="mt-4 font-serif text-2xl font-bold leading-snug text-[#0f1b3a] sm:text-4xl">
            {article.judul}
          </h1>

          <p className="mt-5 text-sm leading-8 text-[#475569] sm:text-base">
            {article.deskripsi}
          </p>

          <div className="mt-8">
            <DalilCard
              arab={article.isi_dalil_arab}
              latin={article.dalil_latin}
              terjemahan={article.terjemahan}
              sumber={article.sumber_rujukan}
            />
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#e2e7f0] pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-[#64748b]">
              Siap mempraktikkan ilmu ini? Hitung kewajiban zakat atau baca niatnya sekarang.
            </p>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row">
              <Link
                to="/panduan-doa"
                className="btn-soft-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <HeartHandshake size={15} />
                Baca Niat &amp; Doa
              </Link>
              <Link
                to="/kalkulator"
                className="btn-primary-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold"
              >
                <Calculator size={15} />
                Buka Kalkulator Zakat
              </Link>
            </div>
          </div>
        </article>
      )}
    </BaseContainer>
  );
}
