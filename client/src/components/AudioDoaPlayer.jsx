import { useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, Square, Volume2 } from 'lucide-react';

export default function AudioDoaPlayer({ audioUrl, teksArab, teksLatin, judul }) {
  const [status, setStatus] = useState('idle'); // idle | loading | playing | paused
  const [mode, setMode] = useState('speech'); // audio | speech
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
  };

  const playWithSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setStatus('idle');
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const voices = synth.getVoices();
    const arabicVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));
    const utterance = new SpeechSynthesisUtterance(
      arabicVoice && teksArab ? teksArab : teksLatin || teksArab || judul
    );
    utterance.lang = arabicVoice ? arabicVoice.lang : 'id-ID';
    if (arabicVoice) utterance.voice = arabicVoice;
    utterance.rate = 0.85;

    utterance.onstart = () => {
      setMode('speech');
      setStatus('playing');
    };
    utterance.onend = () => setStatus('idle');
    utterance.onerror = () => setStatus('idle');

    synth.speak(utterance);
  };

  const handleTogglePlay = async () => {
    if (status === 'playing') {
      if (mode === 'audio' && audioRef.current) {
        audioRef.current.pause();
        setStatus('paused');
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.pause();
        setStatus('paused');
      }
      return;
    }

    if (status === 'paused') {
      if (mode === 'audio' && audioRef.current) {
        await audioRef.current.play();
        setStatus('playing');
      } else if ('speechSynthesis' in window) {
        window.speechSynthesis.resume();
        setStatus('playing');
      }
      return;
    }

    setStatus('loading');

    // Coba audio asset statis hanya jika tersedia; jika tidak, langsung gunakan pelafalan suara browser
    if (audioUrl && audioUrl.startsWith('http')) {
      try {
        const audio = new Audio(audioUrl);
        audioRef.current = audio;
        audio.onended = () => setStatus('idle');
        audio.onerror = () => playWithSpeech();
        await audio.play();
        setMode('audio');
        setStatus('playing');
        return;
      } catch {
        playWithSpeech();
        return;
      }
    }

    playWithSpeech();
  };

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[#dce3f0] bg-[#f2f5fb] px-3 py-2">
      <button
        type="button"
        onClick={handleTogglePlay}
        disabled={status === 'loading'}
        className="btn-primary-gradient inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold disabled:opacity-60"
        aria-label={status === 'playing' ? `Jeda pelafalan ${judul}` : `Putar pelafalan ${judul}`}
      >
        {status === 'loading' ? (
          <Loader2 size={14} className="animate-spin" />
        ) : status === 'playing' ? (
          <Pause size={14} />
        ) : (
          <Play size={14} />
        )}
        {status === 'loading'
          ? 'Memuat...'
          : status === 'playing'
            ? 'Jeda'
            : status === 'paused'
              ? 'Lanjutkan'
              : 'Dengarkan'}
      </button>

      {(status === 'playing' || status === 'paused') && (
        <button
          type="button"
          onClick={stopPlayback}
          className="btn-soft-gradient inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium"
          aria-label="Hentikan pelafalan"
        >
          <Square size={12} />
          Stop
        </button>
      )}

      <span className="inline-flex items-center gap-1.5 text-xs text-[#475569]">
        <Volume2 size={14} className={status === 'playing' ? 'animate-pulse text-[#2563eb]' : ''} />
        {status === 'playing'
          ? 'Sedang melafalkan bacaan...'
          : status === 'paused'
            ? 'Pelafalan dijeda'
            : 'Audio Pelafalan Doa'}
      </span>
    </div>
  );
}
