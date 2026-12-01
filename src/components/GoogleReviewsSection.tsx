import { useState } from 'react';
import { Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../data/astrocore';
import { calculateAverageRating, getInitials } from '../utils/heroSlider';

function ReviewerAvatar({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        aria-hidden="true"
        className="w-12 h-12 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-xs font-semibold text-slate-200 shrink-0"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={`Portrait of ${name}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-12 h-12 rounded-full object-cover object-top border border-white/15 bg-[#121A2C] shrink-0"
    />
  );
}

function GoogleGMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function GoogleReviewsSection() {
  const averageRating = calculateAverageRating(GOOGLE_REVIEWS);

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="relative bg-gradient-to-b from-[#080C17] via-[#0B1120] to-[#080C17] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_center,_rgba(37,99,235,0.08),_transparent_58%)]"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Reviews Header & Google Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-blue-400">
              <GoogleGMark className="w-4 h-4" />
              <span>Google Reviews</span>
            </div>
            <h2
              id="google-reviews-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
            >
              Trusted by Growing Businesses &amp; Online Sellers.
            </h2>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="font-display text-4xl font-bold text-white tabular-nums">
              {averageRating}
            </div>
            <div className="space-y-1">
              <div
                className="flex items-center gap-1 text-amber-400"
                aria-label={`${averageRating} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star
                    key={starIndex}
                    className="w-4 h-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-400 tabular-nums">
                Based on {GOOGLE_REVIEWS.length} Google reviews
              </p>
            </div>
          </div>
        </div>

        {/* All 10 Google Reviews Grid */}
        <div
          data-testid="google-reviews-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {GOOGLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              data-testid="google-review-card"
              className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-6 sm:p-7 flex flex-col justify-between hover:border-blue-500/35 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <ReviewerAvatar src={review.avatarPath} name={review.author} />
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-white leading-snug">
                        {review.author}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {review.role}
                      </p>
                    </div>
                  </div>
                  <GoogleGMark className="w-4 h-4 shrink-0 mt-1" />
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <div
                    className="flex items-center gap-0.5 text-amber-400"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span aria-hidden="true">·</span>
                  <span>{review.service}</span>
                  <span aria-hidden="true">·</span>
                  <span>{review.timeframe}</span>
                </div>

                <p className="mt-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
