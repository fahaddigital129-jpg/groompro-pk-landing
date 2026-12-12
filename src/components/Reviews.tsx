import { Star, BadgeCheck, Quote } from 'lucide-react';
import SafeImage from './SafeImage';
import { REVIEWS } from '@/data/product';

export default function Reviews() {
  return (
    <section className="bg-neutral-950 py-14">
      <div className="mx-auto max-w-5xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-500">
            Verified Buyer Reviews
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-white">
            Real Customers. Real Parcels.
          </h2>
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
            ))}
            <span className="ml-2 text-sm font-medium text-neutral-300">
              4.9/5 from 1,450+ buyers
            </span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 transition-colors hover:border-gold-500/40"
            >
              <div className="relative">
                <SafeImage
                  src={review.photo}
                  alt={review.photoAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-gold-300 backdrop-blur-sm">
                  {review.photoCaption}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-400">
                    <BadgeCheck className="h-4 w-4" /> Verified Buyer
                  </span>
                </div>
                <Quote className="mt-3 h-4 w-4 text-gold-500/60" />
                <p className="mt-1 text-sm leading-relaxed text-neutral-300">
                  {review.comment}
                </p>
                <p className="mt-4 text-sm font-semibold text-white">
                  {review.name}{' '}
                  <span className="font-normal text-neutral-500">({review.city})</span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
