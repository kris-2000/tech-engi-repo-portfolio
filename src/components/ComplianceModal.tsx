import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, RefreshCw, ShieldCheck, X, AlertTriangle, Lock } from 'lucide-react';
import { AuditReportItem, runLiveComplianceAudit } from '../utils/aiAssistant';

interface ComplianceModalProps {
  open: boolean;
  onClose: () => void;
}

export function ComplianceModal({ open, onClose }: ComplianceModalProps) {
  const [items, setItems] = useState<AuditReportItem[]>([]);
  const [passed, setPassed] = useState(true);
  const [scanning, setScanning] = useState(false);

  const runScan = () => {
    setScanning(true);
    window.setTimeout(() => {
      const result = runLiveComplianceAudit();
      setItems(result.items);
      setPassed(result.passed);
      setScanning(false);
    }, 320);
  };

  useEffect(() => {
    if (open) {
      runScan();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-white dark:bg-apple-darkSurface hairline shadow-2xl overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-black/[0.06] dark:border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    Tech Engi & Nashedi AI Compliance Audit
                  </h2>
                  <p className="text-xs text-apple-muted dark:text-apple-darkMuted">
                    Live browser-side scan of rendered DOM text, links, and media sanitization
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close compliance modal"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div
                className={`flex items-center justify-between gap-3 p-4 rounded-2xl border ${
                  passed
                    ? 'bg-emerald-500/[0.07] border-emerald-500/20 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-500/10 border-amber-500/25 text-amber-800 dark:text-amber-200'
                }`}
              >
                <div className="flex items-center gap-2.5 text-sm font-medium">
                  {passed ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                  )}
                  <span>
                    {scanning
                      ? 'Scanning rendered portfolio...'
                      : passed
                        ? 'All checks passed — Ready for Nashedi AI project matching'
                        : 'One or more checks detected an issue'}
                  </span>
                </div>
                <button
                  onClick={runScan}
                  disabled={scanning}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-white/10 hairline hover:bg-black/[0.03] dark:hover:bg-white/15 transition-colors shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${scanning ? 'animate-spin' : ''}`} />
                  Re-scan
                </button>
              </div>

              <div className="divide-y divide-black/[0.06] dark:divide-white/[0.07] rounded-2xl hairline overflow-hidden bg-apple-bg/50 dark:bg-white/[0.02]">
                {items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-4 px-4 py-3.5"
                  >
                    <div className="space-y-0.5">
                      <p className="text-sm font-medium">{item.label}</p>
                      <p className="text-xs text-apple-muted dark:text-apple-darkMuted">
                        {item.detail}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium shrink-0 ${
                        item.passed
                          ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                          : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {item.passed ? `${item.count} ✓` : `${item.count} !`}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] text-xs text-apple-muted dark:text-apple-darkMuted">
                <Lock className="w-4 h-4 mt-0.5 shrink-0 text-apple-blue" />
                <p>
                  All client engagement stays inside the Tech Engi workspace with Statement of Work
                  (SOW) and milestone escrow protection. Reminder: before submitting, confirm that
                  each linked GitHub repository README has zero personal contact info on GitHub.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
