import { Check, Gift } from 'lucide-react';
import { BUNDLES, type Bundle } from '@/data/product';

interface BundleSelectorProps {
  selectedId: string;
  onSelect: (bundle: Bundle) => void;
}

export default function BundleSelector({ selectedId, onSelect }: BundleSelectorProps) {
  return (
    <section className="bg-black py-12">
      <div className="mx-auto max-w-2xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
            Bundle &amp; Save
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-white">
            Choose Your Pack
          </h2>
        </div>

        <div className="mt-8 space-y-4">
          {BUNDLES.map((bundle) => {
            const selected = bundle.id === selectedId;
            const save = bundle.compareAtPrice - bundle.price;
            return (
              <button
                key={bundle.id}
                onClick={() => onSelect(bundle)}
                className={`relative w-full rounded-2xl border p-5 text-left transition-all duration-200 ${
                  selected
                    ? 'border-gold-400 bg-gradient-to-br from-gold-500/10 to-transparent shadow-lg shadow-gold-500/10'
                    : 'border-neutral-800 bg-neutral-900/50 hover:border-neutral-600'
                }`}
              >
                {bundle.badge && (
                  <span className="absolute -top-3 right-4 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-3 py-0.5 text-[11px] font-bold tracking-wide text-neutral-950">
                    {bundle.badge}
                  </span>
                )}
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      selected ? 'border-gold-400 bg-gold-400' : 'border-neutral-600'
                    }`}
                  >
                    {selected && <Check className="h-4 w-4 text-neutral-950" />}
                  </span>
                  <div className="flex-1">
                    <p className="text-base font-semibold text-white">{bundle.label}</p>
                    <p className="mt-0.5 text-sm text-neutral-400">
                      {bundle.tagline}
                      {bundle.freeGift && (
                        <span className="ml-2 inline-flex items-center gap-1 font-medium text-emerald-400">
                          <Gift className="h-3.5 w-3.5" /> {bundle.freeGift}
                        </span>
                      )}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gold-400">
                      Rs. {bundle.price.toLocaleString('en-US')}
                    </p>
                    <p className="text-xs text-neutral-500">
                      <span className="line-through">
                        Rs. {bundle.compareAtPrice.toLocaleString('en-US')}
                      </span>{' '}
                      <span className="font-medium text-emerald-400">Save Rs. {save.toLocaleString('en-US')}</span>
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
