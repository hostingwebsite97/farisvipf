import React, { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';

/**
 * Small "update available" popup.
 * Checks /api/version against the version stored in this browser.
 * When a new version is deployed, the user taps Update and the old
 * cache (service worker + Cache Storage) is cleared before reloading,
 * so every browser/device manually moves to the fresh version.
 */
export default function UpdatePopup() {
  const [newVersion, setNewVersion] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const res = await fetch('/api/version', { cache: 'no-store' });
        const data = await res.json();
        const serverVersion = String(data.version || '');
        if (!serverVersion || cancelled) return;
        const stored = localStorage.getItem('faris_app_version');
        if (!stored) {
          localStorage.setItem('faris_app_version', serverVersion);
        } else if (stored !== serverVersion) {
          setNewVersion(serverVersion);
        }
      } catch {
        // Offline or server busy: try again on next visit.
      }
    };
    check();
    const timer = setInterval(check, 5 * 60 * 1000);
    return () => { cancelled = true; clearInterval(timer); };
  }, []);

  if (!newVersion) return null;

  const applyUpdate = async () => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        await Promise.all(registrations.map((r) => r.unregister()));
      }
    } catch {
      // Reload anyway; the new version marker below stops the popup loop.
    }
    localStorage.setItem('faris_app_version', newVersion);
    window.location.reload();
  };

  return (
    <div className="fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-[9999] w-[calc(100%-2rem)] max-w-sm">
      <div className="bg-slate-900 text-white rounded-2xl shadow-2xl border border-emerald-500/40 px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-sm font-bold leading-tight">New update available</p>
          <p className="text-xs text-slate-300 leading-tight mt-0.5">
            Tap update to clear old cache and load the latest version.
          </p>
        </div>
        <button
          onClick={applyUpdate}
          className="shrink-0 inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold px-3.5 py-2 rounded-xl cursor-pointer transition-colors"
        >
          <RefreshCw size={15} /> Update
        </button>
        <button
          onClick={() => setNewVersion(null)}
          aria-label="Dismiss"
          className="shrink-0 text-slate-400 hover:text-white cursor-pointer"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
