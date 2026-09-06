import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function PwaInstallBanner() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Check if user dismissed it recently
      const dismissed = localStorage.getItem('faris_pwa_dismissed');
      if (!dismissed) {
        setShowBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Also show after 3 seconds if not installed and not dismissed as a handy banner
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('faris_pwa_dismissed');
      if (!window.matchMedia('(display-mode: standalone)').matches && !dismissed) {
        setShowBanner(true);
      }
    }, 3000);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      clearTimeout(timer);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      // Fallback instructions modal or alert for iOS/browsers
      alert(isAr 
        ? 'لتثبيت التطبيق: اضغط على زر المشاركة (Share) في متصفحك ثم اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).'
        : 'To install: Tap the Share button in your browser and select "Add to Home Screen".'
      );
    }
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem('faris_pwa_dismissed', 'true');
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-50 bg-slate-900/95 backdrop-blur-md text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/30 flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-saudi-green)]/20 text-[var(--color-saudi-emerald)] border border-emerald-500/30 flex items-center justify-center shrink-0">
          <Smartphone size={20} />
        </div>
        <div>
          <h4 className="text-xs font-bold text-white">
            {isAr ? 'تثبيت تطبيق فارس VIP' : 'Install Faris VIP App'}
          </h4>
          <p className="text-[11px] text-slate-300 mt-0.5">
            {isAr ? 'لتجربة أسرع وحجز فوري بدون متصفح' : 'For quick booking & offline access'}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          onClick={handleInstallClick}
          className="px-3 py-2 bg-[var(--color-saudi-green)] hover:bg-[var(--color-saudi-emerald)] text-white rounded-xl text-xs font-bold transition-all shadow-md flex items-center gap-1 cursor-pointer"
        >
          <Download size={14} />
          <span>{isAr ? 'تثبيت' : 'Install'}</span>
        </button>
        <button
          onClick={handleDismiss}
          className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
