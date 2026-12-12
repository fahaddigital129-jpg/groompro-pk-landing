import { useState } from 'react';
import { Loader2, PackageOpen, RefreshCcw, Truck, Lock } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Bundle } from '@/data/product';

interface CheckoutFormProps {
  bundle: Bundle;
  onSuccess: () => void;
}

const WHATSAPP_PLACEHOLDER = '0300 1234567';

function isValidPkPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return /^(0)?3\d{9}$/.test(digits) || /^923\d{9}$/.test(digits);
}

export default function CheckoutForm({ bundle, onSuccess }: CheckoutFormProps) {
  const [form, setForm] = useState({ name: '', whatsapp: '', address: '', city: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const update = (field: string, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: '' }));
  };

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 3) next.name = 'Please enter your full name';
    if (!isValidPkPhone(form.whatsapp))
      next.whatsapp = 'Enter a valid Pakistani mobile number';
    if (form.address.trim().length < 10)
      next.address = 'Please enter your complete delivery address';
    if (form.city.trim().length < 2) next.city = 'Please enter your city';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;
    setSubmitting(true);
    const { error } = await supabase.from('orders').insert({
      customer_name: form.name.trim(),
      whatsapp_number: form.whatsapp.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      bundle: bundle.id,
      quantity: bundle.units,
      total_price: bundle.price,
    });
    setSubmitting(false);
    if (error) {
      setSubmitError(
        'Order place nahi ho saka. Barah-e-karam dobara koshish karein ya WhatsApp par rabta karein.'
      );
      return;
    }
    onSuccess();
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-neutral-900 px-4 py-3 text-base text-white placeholder-neutral-500 outline-none transition-colors focus:border-gold-400 ${
      errors[field] ? 'border-red-500' : 'border-neutral-700'
    }`;

  return (
    <section id="checkout" className="bg-gradient-to-b from-black to-neutral-950 py-14">
      <div className="mx-auto max-w-2xl px-4">
        <div className="rounded-3xl border border-gold-500/25 bg-neutral-900/70 p-6 shadow-2xl shadow-gold-500/5 sm:p-8">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
              Cash on Delivery
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white">
              Complete Your Order
            </h2>
            <p className="mt-2 text-sm text-neutral-400">
              Pay only when the parcel is in your hands. No advance payment.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-neutral-300">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
                placeholder="e.g. Ahmed Raza"
                className={inputClass('name')}
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="whatsapp" className="mb-1.5 block text-sm font-medium text-neutral-300">
                WhatsApp Number
              </label>
              <input
                id="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={form.whatsapp}
                onChange={(e) => update('whatsapp', e.target.value)}
                placeholder={WHATSAPP_PLACEHOLDER}
                className={inputClass('whatsapp')}
              />
              {errors.whatsapp && (
                <p className="mt-1.5 text-xs text-red-400">{errors.whatsapp}</p>
              )}
            </div>

            <div>
              <label htmlFor="address" className="mb-1.5 block text-sm font-medium text-neutral-300">
                Full Address
              </label>
              <textarea
                id="address"
                rows={3}
                value={form.address}
                onChange={(e) => update('address', e.target.value)}
                placeholder="House / Street / Area name"
                className={`${inputClass('address')} resize-none`}
              />
              {errors.address && (
                <p className="mt-1.5 text-xs text-red-400">{errors.address}</p>
              )}
            </div>

            <div>
              <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-neutral-300">
                City
              </label>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                value={form.city}
                onChange={(e) => update('city', e.target.value)}
                placeholder="e.g. Karachi"
                className={inputClass('city')}
              />
              {errors.city && <p className="mt-1.5 text-xs text-red-400">{errors.city}</p>}
            </div>

            <div className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 px-5 py-4">
              <div>
                <p className="text-sm font-medium text-neutral-300">
                  {bundle.label} — {bundle.tagline}
                </p>
                <p className="text-xs text-neutral-500">Cash on Delivery</p>
              </div>
              <p className="text-2xl font-bold text-gold-400">
                Rs. {bundle.price.toLocaleString('en-US')}
              </p>
            </div>

            {submitError && (
              <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-gold-400 to-gold-600 px-6 py-5 text-lg font-extrabold tracking-wide text-neutral-950 shadow-xl shadow-gold-500/30 transition-transform hover:scale-[1.01] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className="absolute inset-0 animate-ping-slow bg-white/20" aria-hidden />
              <span className="relative flex items-center justify-center gap-2">
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" /> Placing Order...
                  </>
                ) : (
                  'CONFIRM CASH ON DELIVERY ORDER'
                )}
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-1 text-center">
              {[
                { icon: PackageOpen, text: 'Parcel Khol Kar Check Karne Ki Ijazat Hai' },
                { icon: RefreshCcw, text: '3-Day Free Exchange' },
                { icon: Truck, text: 'TCS Delivery 2-3 Days' },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-neutral-400"
                >
                  <Icon className="h-4 w-4 text-gold-400" /> {text}
                </span>
              ))}
            </div>

            <p className="flex items-center justify-center gap-1.5 pb-1 text-[11px] text-neutral-600">
              <Lock className="h-3 w-3" /> Your details are only used to deliver your order.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
