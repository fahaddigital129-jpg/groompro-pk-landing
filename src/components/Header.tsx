import { ShieldCheck, Truck, BadgeCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold-500/15 bg-neutral-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-gold-400 to-gold-600">
            <span className="font-serif text-sm font-bold text-neutral-950">G</span>
          </span>
          <span className="font-serif text-lg font-semibold tracking-wide text-white">
            GroomPro <span className="text-gold-400">PK</span>
          </span>
        </div>
        <div className="hidden items-center gap-5 text-xs text-neutral-400 sm:flex">
          <span className="flex items-center gap-1.5">
            <Truck className="h-4 w-4 text-gold-400" /> TCS 2-3 Days
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-gold-400" /> 3-Day Exchange
          </span>
        </div>
        <span className="flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-[11px] font-semibold text-gold-300 sm:hidden">
          <BadgeCheck className="h-3.5 w-3.5" /> COD Available
        </span>
      </div>
    </header>
  );
}
