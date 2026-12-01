import { ArrowRight, Check } from 'lucide-react';
import { VISIBILITY_PILLARS, type PageRoute } from '../data/astrocore';
import { SafeImage } from '../components/SafeImage';

interface VisibilityPageProps {
  onNavigate: (
    page: PageRoute,
    options?: { contactService?: string }
  ) => void;
}

export function VisibilityPage({ onNavigate }: VisibilityPageProps) {
  return (
    <div className="bg-[#06080E] text-slate-100">
      {/* Visibility Hero */}
      <section className="relative bg-gradient-to-b from-[#06080E] via-[#080C17] to-[#0A0F1D] py-20 sm:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.14),_transparent_58%)]"
        />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-blue-400">
                Search &amp; AI Discovery
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white text-balance">
                Get Found. Get Answered. Get Recommended.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Search is no longer limited to traditional Google results.
                AstroCore helps businesses improve their visibility across
                search engines, answer engines, and AI-powered discovery.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      contactService: 'Google Visibility: SEO, AEO and GEO Setup',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  <span>Improve My Visibility</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-white/10 aspect-[16/9] bg-[#0B101B]">
                <SafeImage
                  src="/src/assets/images/visibility_search_core_1795019081010.jpg"
                  alt="Dark crystalline monolith splitting light into three geometric paths representing SEO, AEO, and GEO discovery"
                  fallbackTitle="SEO · AEO · GEO Visibility Architecture"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO, AEO, GEO Detailed Sections */}
      <section className="bg-gradient-to-b from-[#0A0F1D] via-[#0B1120] to-[#080C17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          {VISIBILITY_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3 text-sm font-semibold text-blue-400">
                    <span className="font-mono tabular-nums">0{idx + 1}</span>
                    <span aria-hidden="true">/</span>
                    <span>{pillar.code}</span>
                  </div>
                  <h2 className="font-display text-3xl font-bold tracking-tight text-white">
                    {pillar.code} — {pillar.fullName}
                  </h2>
                  <p className="text-base sm:text-lg font-medium text-slate-200">
                    {pillar.summary}
                  </p>
                  <p className="text-base text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          contactService:
                            'Google Visibility: SEO, AEO and GEO Setup',
                        })
                      }
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      <span>Request {pillar.code} Strategy</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-10">
                  <h3 className="text-sm font-semibold text-white mb-4">
                    Focus Areas
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {pillar.areas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
                      >
                        <Check
                          className="w-4 h-4 text-blue-400 mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Visibility Comparison */}
      <section className="bg-gradient-to-b from-[#080C17] via-[#090D18] to-[#06080E] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-blue-400">
              Discovery Framework
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              One Business. Multiple Ways to Be Discovered.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VISIBILITY_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="rounded-2xl border border-white/10 bg-[#0D1322]/90 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-3xl font-bold text-white">
                    {pillar.code}
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-base font-semibold text-blue-400">
                    <span aria-hidden="true">→</span>
                    <span>{pillar.outcomeLabel}</span>
                  </div>
                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                    {pillar.fullName}: {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visibility CTA */}
      <section className="bg-gradient-to-b from-[#06080E] to-[#05070C] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0D1424] to-[#090D18] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                How Visible Is Your Business?
              </h2>
              <p className="text-base sm:text-lg text-slate-300">
                Let&apos;s identify where your business is currently visible and
                where there are opportunities to improve.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onNavigate('contact', {
                  contactService: 'Google Visibility: SEO, AEO and GEO Setup',
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>Improve My Visibility</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
