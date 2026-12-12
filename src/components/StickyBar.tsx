import { ArrowDown } from 'lucide-react';

interface StickyBarProps {
  price: number;
  onOrderClick: () => void;
}

export default function StickyBar({ price, onOrderClick }: StickyBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold-500/20 bg-neutral-950/95 px-4 py-3 backdrop-blur-md sm:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-wide text-neutral-500">
            Cash on Delivery
          </p>
          <p className="text-lg font-bold leading-tight text-gold-400">
            Rs. {price.toLocaleString('en-US')}
          </p>
        </div>
        <button
          onClick={onOrderClick}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-3 text-base font-bold text-neutral-950 shadow-lg shadow-gold-500/25 transition-transform active:scale-95"
        >
          Order Now <ArrowDown className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
