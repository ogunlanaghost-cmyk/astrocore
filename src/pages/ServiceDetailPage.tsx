import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Maximize2,
  Star,
  X,
} from 'lucide-react';
import {
  GOOGLE_REVIEWS,
  SERVICES,
  VISIBILITY_PILLARS,
  WEBSITE_PAST_WORKS,
  type PageRoute,
  type ServiceId,
  type WebsitePastWork,
} from '../data/astrocore';
import { getReviewsForService, getServiceById } from '../utils/navigation';
import { getInitials } from '../utils/heroSlider';
import { SafeImage } from '../components/SafeImage';
import { VideoPastWorksSection } from '../components/VideoPastWorksSection';

interface ServiceDetailPageProps {
  serviceId: ServiceId;
  onNavigate: (
    page: PageRoute,
    options?: { service?: ServiceId; contactService?: string }
  ) => void;
}

function ReviewPortrait({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        aria-hidden="true"
        className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center text-xs font-semibold text-slate-200 shrink-0"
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
      className="w-11 h-11 rounded-full object-cover object-top border border-white/15 bg-[#121A2C] shrink-0"
    />
  );
}

export function ServiceDetailPage({
  serviceId,
  onNavigate,
}: ServiceDetailPageProps) {
  const [activePreview, setActivePreview] = useState<WebsitePastWork | null>(
    null
  );

  useEffect(() => {
    setActivePreview(null);
  }, [serviceId]);

  useEffect(() => {
    if (!activePreview) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePreview(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePreview]);

  const service = getServiceById(serviceId) ?? SERVICES[0];
  const relatedReviews = getReviewsForService(service, GOOGLE_REVIEWS).slice(
    0,
    2
  );
  const otherServices = SERVICES.filter((item) => item.id !== service.id);
  const isVideoAdsService = service.id === 'ai-video-ads-reels';
  const isWebsiteService = service.id === 'website-app-design';
  const isVisibilityService = service.id === 'google-visibility';

  return (
    <div className="bg-[#06080E] text-slate-100">
      {/* Individual Service Hero */}
      <section className="relative bg-gradient-to-b from-[#06080E] via-[#080D18] to-[#090E1A] py-16 sm:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_80%_28%,_rgba(37,99,235,0.12),_transparent_68%)]"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center gap-3 text-sm">
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Services</span>
            </a>
            <span aria-hidden="true" className="text-slate-600">
              /
            </span>
            <span className="font-mono text-xs text-blue-400 tabular-nums">
              Service {service.number}
            </span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-xs text-slate-400">{service.shortMeta}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white text-balance">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed max-w-2xl">
                {service.subheadline}
              </p>

              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                {service.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      contactService: service.contactOption,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {isVideoAdsService && (
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('video-past-works')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                  >
                    <span>Watch Past Works</span>
                  </button>
                )}

                {isWebsiteService && (
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('past-works')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                  >
                    <span>View Past Works</span>
                  </button>
                )}

                {isVisibilityService && (
                  <button
                    type="button"
                    onClick={() => onNavigate('visibility')}
                    className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                  >
                    <span>Explore Full Visibility Guide</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              {service.imagePath ? (
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#070A12] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px]">
                  <SafeImage
                    src={service.imagePath}
                    alt={service.imageAlt || service.title}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover object-[68%_center]"
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-[#0D1424]/90 p-7 sm:p-8 flex flex-col justify-between h-full space-y-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-blue-400">
                      Three-Layer Discovery Architecture
                    </p>
                    <h2 className="font-display text-2xl font-bold text-white">
                      SEO · AEO · GEO Working Together
                    </h2>
                  </div>

                  <div className="divide-y divide-white/10">
                    {VISIBILITY_PILLARS.map((pillar) => (
                      <div key={pillar.id} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="font-display text-lg font-bold text-white">
                            {pillar.code}
                          </span>
                          <span className="text-xs font-medium text-blue-400">
                            {pillar.outcomeLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-slate-300 leading-relaxed">
                          {pillar.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Past Works Video Showcase for AI Video Ads & Promotional Videos */}
      {isVideoAdsService && <VideoPastWorksSection />}

      {/* Dedicated Past Works Portfolio Showcase for Website & App Design */}
      {isWebsiteService && (
        <section
          id="past-works"
          aria-labelledby="past-works-heading"
          className="scroll-mt-20 relative bg-gradient-to-b from-[#090E1A] via-[#0B1120] to-[#090E1A] py-20 sm:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_22%_45%,_rgba(37,99,235,0.08),_transparent_70%)]"
          />
          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="space-y-3 max-w-2xl">
                <p className="text-sm font-semibold text-blue-400">
                  Selected Website Projects
                </p>
                <h2
                  id="past-works-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
                >
                  Past Works.
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  Recent websites, digital storefronts, and web application
                  interfaces designed around clarity, speed, and conversion.
                </p>
              </div>

              <p className="text-xs font-medium text-slate-400 tabular-nums shrink-0">
                {WEBSITE_PAST_WORKS.length} Featured Websites · Click any site to
                view full page
              </p>
            </div>

            <div
              data-testid="website-past-works-grid"
              className="grid grid-cols-1 md:grid-cols-2 gap-7"
            >
              {WEBSITE_PAST_WORKS.map((work, index) => (
                <article
                  key={work.id}
                  data-testid="past-work-card"
                  className="group rounded-2xl border border-white/10 bg-[#0E1525]/90 overflow-hidden flex flex-col justify-between hover:border-blue-500/45 transition-colors"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActivePreview(work)}
                      aria-label={`Inspect full preview of ${work.title}`}
                      className="relative block w-full aspect-[16/10] overflow-hidden border-b border-white/10 bg-[#070A12] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-400"
                    >
                      <SafeImage
                        src={work.imagePath}
                        alt={work.imageAlt}
                        fallbackTitle={work.title}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#06080E]/85 backdrop-blur-sm border border-white/15 text-xs font-medium text-white opacity-95 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Full Page</span>
                      </span>
                    </button>

                    <div className="p-7 sm:p-8">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
                        <span className="font-mono font-semibold text-blue-400 tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{work.clientType}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {work.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {work.summary}
                      </p>

                      <p className="mt-4 pt-4 border-t border-white/10 text-xs font-medium text-slate-400">
                        {work.deliverables}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Supported E-Commerce Platforms Section for Store Setup & Fixes */}
      {service.platforms && (
        <section className="bg-gradient-to-b from-[#090E1A] via-[#0B1120] to-[#090E1A] py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10 space-y-3">
              <p className="text-sm font-semibold text-blue-400">
                Platform Expertise
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Supported E-Commerce Platforms.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                From full launch builds to mobile layout and checkout fixes, we
                work across the major platforms online sellers rely on.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {service.platforms.map((platform, idx) => (
                <div
                  key={platform}
                  className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-6 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs text-blue-400 tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">
                      {platform}
                    </h3>
                  </div>
                  <CheckCircle2
                    className="w-5 h-5 text-blue-400 shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Detailed SEO / AEO / GEO Breakdown for Google Visibility */}
      {isVisibilityService && (
        <section className="bg-gradient-to-b from-[#090E1A] via-[#0B1120] to-[#090E1A] py-16 sm:py-20">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10 space-y-3">
              <p className="text-sm font-semibold text-blue-400">
                Search &amp; AI Discovery Pillars
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                How We Structure SEO, AEO &amp; GEO.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VISIBILITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.id}
                  className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-white/10">
                      <span className="font-display text-2xl font-bold text-white">
                        {pillar.code}
                      </span>
                      <span className="text-xs font-medium text-blue-400 text-right">
                        {pillar.outcomeLabel}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-white">
                      {pillar.fullName}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {pillar.areas.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-sm text-slate-300"
                        >
                          <Check
                            className="w-4 h-4 text-blue-400 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What's Included, Built For & Outcomes */}
      <section className="bg-gradient-to-b from-[#090E1A] via-[#090E1A] to-[#080C16] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Deliverables */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-blue-400">
                  Scope &amp; Deliverables
                </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                  What&apos;s Included.
                </h2>
              </div>

              <ul className="divide-y divide-white/10 border-y border-white/10">
                {service.includes.map((item) => (
                  <li
                    key={item}
                    className="py-4 flex items-center gap-3.5 text-base text-slate-200"
                  >
                    <Check
                      className="w-4 h-4 text-blue-400 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ideal For & Key Outcomes */}
            <div className="lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-12 space-y-10">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-blue-400">
                  Who It&apos;s Built For
                </p>
                <ul className="space-y-3">
                  {service.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-blue-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-4">
                <p className="text-sm font-semibold text-blue-400">
                  Expected Outcomes
                </p>
                <ul className="space-y-3">
                  {service.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-slate-200 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 text-blue-400 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tailored 4-Step Execution Workflow */}
      <section className="bg-gradient-to-b from-[#080C16] via-[#0A0F1D] to-[#080C17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-blue-400">How It Works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Our {service.shortTitle} Process.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.workflowSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl border border-white/10 bg-[#0D1424]/85 p-6 sm:p-7"
              >
                <div className="font-mono text-sm font-semibold text-blue-400 tabular-nums">
                  {step.step} — {step.title}
                </div>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Client Reviews */}
      <section className="bg-gradient-to-b from-[#080C17] via-[#0B1120] to-[#080C16] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10 space-y-3">
            <p className="text-sm font-semibold text-blue-400">
              Client Feedback
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              What Clients Say About Our Work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedReviews.map((review) => (
              <article
                key={review.id}
                className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5">
                    <ReviewPortrait
                      src={review.avatarPath}
                      name={review.author}
                    />
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {review.author}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {review.role}
                      </p>
                    </div>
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

      {/* Explore Other Individual Services */}
      <section className="bg-gradient-to-b from-[#080C16] to-[#06080E] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-blue-400">
                More AstroCore Services
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Explore Other Services.
              </h2>
            </div>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap"
            >
              View All Services →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {otherServices.map((other) => (
              <a
                key={other.id}
                href={`#/services/${other.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services', { service: other.id });
                }}
                className="group rounded-2xl border border-white/10 bg-[#0E1525]/80 hover:border-blue-500/45 p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-blue-400 tabular-nums">
                    {other.number}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-white group-hover:text-blue-300 transition-colors">
                    {other.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {other.previewDescription}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-blue-400 transition-colors">
                  <span>Open Service Page</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final Service Conversion CTA */}
      <section className="bg-gradient-to-b from-[#06080E] to-[#05070C] py-16 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0D1424] to-[#090D18] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Ready to Get Started With {service.shortTitle}?
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Share your goals and timeline with AstroCore and we&apos;ll map
                out the clearest next steps for your project.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate('contact', {
                  contactService: service.contactOption,
                })
              }
              className="inline-flex items-center gap-2 px-7 py-4 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>{service.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Past Work Full Preview Lightbox Modal */}
      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePreview.title} full website preview`}
          onClick={() => setActivePreview(null)}
          className="fixed inset-0 z-50 bg-[#05070C]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0C1220] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {activePreview.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {activePreview.clientType} · {activePreview.deliverables} ·
                  Scroll to view full page
                </p>
              </div>
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setActivePreview(null)}
                className="w-10 h-10 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center text-slate-200 hover:text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-y-auto bg-[#06080E]">
              <SafeImage
                src={activePreview.imagePath}
                alt={activePreview.imageAlt}
                fallbackTitle={activePreview.title}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
