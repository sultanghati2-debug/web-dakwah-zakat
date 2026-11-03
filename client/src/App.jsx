import { useEffect, useState } from 'react';

export default function App() {
  const [status, setStatus] = useState('Connecting to backend...');

  useEffect(() => {
    fetch('http://localhost:5000/api/health')
      .then((res) => res.json())
      .then((data) => setStatus(`Backend connected! DB Time: ${data.dbTime}`))
      .catch(() => setStatus('Failed to connect to backend'));
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-xl shadow-lg border border-slate-700 text-center max-w-md">
        <h1 className="text-3xl font-bold text-teal-400 mb-4">React + Vite + Express</h1>
        <p className="text-slate-300 text-sm">{status}</p>
      </div>
    </div>
  );
}