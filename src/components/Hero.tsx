import { useState } from 'react';
import { Star, Truck, ShieldCheck, BatteryCharging, Zap } from 'lucide-react';
import SafeImage from './SafeImage';
import { HERO_GALLERY } from '@/data/product';

interface HeroProps {
  price: number;
  onOrderClick: () => void;
}

const BENEFITS = [
  { icon: ShieldCheck, title: 'All-Metal Body', desc: 'Heavy-duty carved alloy' },
  { icon: BatteryCharging, title: '120-Min Runtime', desc: 'Cordless operation' },
  { icon: Zap, title: 'Zero-Gap T-Blade', desc: 'Carbon steel, no pulling' },
  { icon: Truck, title: 'TCS Delivery', desc: '2-3 days nationwide' },
];

function ProductVisual() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = HERO_GALLERY[selectedIndex];

  return (
    <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm">
      <div
        className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-gold-400/35 via-amber-100/10 to-gold-300/35 blur-xl"
        aria-hidden
      />
      <SafeImage
        src={selectedImage.src}
        alt={selectedImage.alt}
        className="relative aspect-[4/5] w-full rounded-2xl bg-amber-50 object-contain object-center p-1 shadow-2xl shadow-gold-500/20 ring-1 ring-gold-300/70"
      />
      <div className="relative mt-4 flex justify-center gap-3">
        {HERO_GALLERY.map((image, index) => {
          const selected = index === selectedIndex;
          return (
            <button
              key={image.src}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-label={`Show ${image.label}`}
              aria-pressed={selected}
              className={`group rounded-xl p-1 transition-all ${
                selected
                  ? 'bg-gold-400 shadow-lg shadow-gold-500/20'
                  : 'bg-neutral-800 hover:bg-neutral-700'
              }`}
            >
              <SafeImage
                src={image.src}
                alt=""
                className="h-16 w-16 rounded-lg object-cover sm:h-20 sm:w-20"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BenefitPills({ desktop = false }: { desktop?: boolean }) {
  return (
    <div className={desktop ? 'hidden md:grid md:grid-cols-4 md:gap-3' : 'grid grid-cols-2 gap-2.5 md:hidden'}>
      {BENEFITS.map(({ icon: Icon, title, desc }) => (
        <div
          key={title}
          className={
            desktop
              ? 'rounded-2xl border border-neutral-800 bg-neutral-900/60 p-4 text-center transition-colors hover:border-gold-500/40'
              : 'flex min-h-[4.25rem] items-center gap-2 rounded-full border border-gold-500/20 bg-neutral-900/70 px-3 py-2'
          }
        >
          <Icon className={desktop ? 'mx-auto h-6 w-6 text-gold-400' : 'h-5 w-5 shrink-0 text-gold-400'} />
          <div className={desktop ? '' : 'min-w-0'}>
            <p className={desktop ? 'mt-2 text-sm font-semibold text-white' : 'truncate text-xs font-semibold text-white'}>
              {title}
            </p>
            <p className={desktop ? 'mt-0.5 text-xs text-neutral-500' : 'truncate text-[10px] text-neutral-500'}>
              {desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Hero({ price, onOrderClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-950 to-black pt-16">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gold-500/15 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-4 pb-10 pt-7 sm:pt-16">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 text-xs font-medium text-gold-300">
              <Star className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />
              4.9/5 Rating (1,450+ Verified Pakistani Buyers)
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl md:mt-5">
              Salon-Grade Precision{' '}
              <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-600 bg-clip-text text-transparent">
                Beard &amp; Hair
              </span>{' '}
              Grooming At Home
            </h1>

            <div className="mt-6 md:hidden">
              <ProductVisual />
            </div>

            <p className="mt-8 text-base leading-relaxed text-neutral-400 sm:text-lg md:mt-4">
              Full heavy-duty metal body, 120-minute cordless runtime, zero-pulling
              sharp carbon steel T-blade.
            </p>

            <div className="mt-5 md:hidden">
              <BenefitPills />
            </div>

            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row md:items-start md:justify-start">
              <button
                onClick={onOrderClick}
                className="w-full rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 px-8 py-4 text-base font-bold text-neutral-950 shadow-lg shadow-gold-500/25 transition-transform hover:scale-[1.02] active:scale-95 sm:w-auto"
              >
                Order Now — Rs. {price.toLocaleString('en-US')}
              </button>
              <span className="text-xs text-neutral-500">
                Cash on Delivery • Parcel open kar ke check karein
              </span>
            </div>
          </div>

          <div className="hidden md:block">
            <ProductVisual />
          </div>
        </div>

        <div className="mt-14">
          <BenefitPills desktop />
        </div>
      </div>
    </section>
  );
}
