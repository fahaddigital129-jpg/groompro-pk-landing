import { CheckCircle2, Clock, X } from 'lucide-react';

interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SuccessModal({ open, onClose }: SuccessModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-gold-500/30 bg-neutral-900 p-8 text-center shadow-2xl shadow-gold-500/20">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-800 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 ring-2 ring-emerald-500/40">
          <CheckCircle2 className="h-9 w-9 text-emerald-400" />
        </div>
        <h2 className="mt-5 font-serif text-2xl font-bold text-white">
          Order Confirmed!
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-neutral-300">
          Hamari team <span className="font-semibold text-gold-400">WhatsApp par 15 min</span>{' '}
          mein confirm karegi.
        </p>
        <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-xs text-neutral-400">
          <Clock className="h-4 w-4 text-gold-400" />
          Delivery via TCS within 2-3 working days
        </div>
        <button
          onClick={onClose}
          className="mt-6 w-full rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3.5 font-bold text-neutral-950 transition-transform hover:scale-[1.02] active:scale-95"
        >
          Done
        </button>
      </div>
    </div>
  );
}
