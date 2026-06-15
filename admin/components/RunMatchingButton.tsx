'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Zap, RefreshCw } from 'lucide-react';

export function RunMatchingButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const handleRun = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/matches/run-all', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setResult({ ok: true, message: data.message });
        router.refresh(); // re-render server component to show new matches
      } else {
        setResult({ ok: false, message: data.error ?? 'Unknown error' });
      }
    } catch (e: any) {
      setResult({ ok: false, message: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 items-start">
      <button
        onClick={handleRun}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-opacity disabled:opacity-60"
        style={{ background: '#0C449F' }}
      >
        {loading
          ? <><RefreshCw size={15} className="animate-spin" /> Running…</>
          : <><Zap size={15} /> Run Matching Now</>
        }
      </button>
      {result && (
        <p className={`text-xs font-medium ${result.ok ? 'text-green-600' : 'text-red-600'}`}>
          {result.message}
        </p>
      )}
    </div>
  );
}
