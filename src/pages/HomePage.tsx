import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  PROCESS_STEPS,
  SERVICES,
  VISIBILITY_PILLARS,
  WHY_ASTROCORE,
  type PageRoute,
  type ServiceId,
} from '../data/astrocore';
import { HeroBackgroundSlider } from '../components/HeroBackgroundSlider';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (
    page: PageRoute,
    options?: { service?: ServiceId; contactService?: string }
  ) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="bg-[#06080E] text-slate-100">
      {/* Hero Background Image Slider */}
      <HeroBackgroundSlider
        onNavigate={(page, options) => onNavigate(page, options)}
      />

      {/* Home Services Preview */}
      <section className="relative bg-gradient-to-b from-[#090E1A] via-[#0B111F] to-[#080C16] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(37,99,235,0.08),_transparent_55%)]"
        />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-blue-400">
                Core Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Everything You Need to Grow Online.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 rounded-lg transition-colors self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.filter((service) => Boolean(service.imagePath)).map(
              (service) => (
                <div
                  key={service.id}
                  className="group bg-[#0E1525]/85 rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between hover:border-blue-500/45 transition-colors"
                >
                  <div>
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#070A12]">
                      <SafeImage
                        src={service.imagePath!}
                        alt={service.imageAlt || service.title}
                        fallbackTitle={service.title}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-7 sm:p-8 pb-0">
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <span className="font-mono text-sm font-medium text-blue-400 tabular-nums">
                          {service.number}
                        </span>
                        <span className="text-xs font-medium text-slate-400 text-right">
                          {service.shortMeta}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {service.previewDescription}
                      </p>

                      {service.platforms && (
                        <p className="mt-4 text-xs font-medium text-slate-400 leading-relaxed">
                          {service.platforms.join(' · ')}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="p-7 sm:p-8 pt-6 mt-6 border-t border-white/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('services', { service: service.id })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-400 transition-colors"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              )
            )}

            {SERVICES.filter((service) => !service.imagePath).map((service) => (
              <div
                key={service.id}
                className="md:col-span-2 group bg-[#0E1525]/85 rounded-2xl border border-white/10 p-7 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8 hover:border-blue-500/45 transition-colors"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-sm font-medium text-blue-400 tabular-nums">
                      {service.number}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {service.shortMeta}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {service.previewDescription}
                  </p>
                </div>

                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('services', { service: service.id })
                    }
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-blue-400 transition-colors whitespace-nowrap"
                  >
                    <span>Explore {service.shortTitle}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visibility Preview */}
      <section className="relative bg-gradient-to-b from-[#080C16] via-[#0A0F1D] to-[#070A13] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(37,99,235,0.1),_transparent_60%)]"
        />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-blue-400">
                Modern Search Visibility
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Be Found Beyond Traditional Search.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-base text-slate-300 leading-relaxed">
                Search is changing. AstroCore helps businesses optimize their
                digital presence for Google, answer engines, and AI-powered
                search experiences.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('visibility')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <span>Explore Visibility</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISIBILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl border border-white/10 bg-[#0D1322]/90 p-7 flex flex-col justify-between hover:border-blue-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/10">
                    <span className="font-display text-2xl font-bold text-white tracking-tight">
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
                    {pillar.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('visibility')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>See {pillar.code} breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AstroCore */}
      <section className="bg-gradient-to-b from-[#070A13] via-[#090E1A] to-[#080C17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-blue-400">Why AstroCore</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Your Digital Presence Has More Potential.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_ASTROCORE.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#0E1525]/80 p-6 sm:p-7"
              >
                <CheckCircle2
                  className="w-5 h-5 text-blue-400 mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <GoogleReviewsSection />

      {/* Process */}
      <section className="bg-gradient-to-b from-[#080C17] via-[#0A0F1C] to-[#06080E] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-blue-400">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              From Idea to Impact.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#0D1322]/80 p-6 sm:p-7"
              >
                <div className="font-mono text-sm font-semibold text-blue-400 tabular-nums">
                  {item.step} — {item.title}
                </div>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-b from-[#06080E] to-[#05070C] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0D1424] to-[#090D18] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Ready to Build Your Digital Growth Engine?
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Tell us what you&apos;re trying to achieve. AstroCore can help
                you create, fix, optimize, and grow your digital presence.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-7 py-4 text-sm sm:text-base font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
