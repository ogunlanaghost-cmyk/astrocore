import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, type PageRoute, type ServiceId } from '../data/astrocore';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onNavigate: (
    page: PageRoute,
    options?: { service?: ServiceId; contactService?: string }
  ) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="bg-[#06080E] text-slate-100">
      {/* Services Hero */}
      <section className="relative bg-gradient-to-b from-[#06080E] via-[#080C16] to-[#0A0F1C] py-20 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.14),_transparent_55%)]"
        />
        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-blue-400">
              AstroCore Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white text-balance">
              Digital Services Built Around Growth.
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Explore each dedicated service page below—from AI video ads and
              social media management to online store setup, Google visibility,
              and website &amp; app design.
            </p>
          </div>

          {/* Direct Links to Individual Service Pages */}
          <div className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#/services/${service.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('services', { service: service.id });
                }}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border bg-white/[0.04] text-slate-200 border-white/10 hover:bg-white/[0.09] hover:border-blue-500/45 transition-colors whitespace-nowrap shrink-0"
              >
                {service.number}. {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Services Directory Cards Linking to Separate Individual Pages */}
      <section className="bg-gradient-to-b from-[#0A0F1C] via-[#080C17] to-[#05070C] py-16 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
          {SERVICES.map((service, index) => {
            const hasImage = Boolean(service.imagePath);

            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="rounded-2xl border border-white/10 hover:border-blue-500/35 bg-[#0E1525]/85 p-7 sm:p-10 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-2">
                      <p className="font-mono text-sm font-semibold text-blue-400 tabular-nums">
                        Service {service.number}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                        <a
                          href={`#/services/${service.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('services', { service: service.id });
                          }}
                          className="hover:text-blue-300 transition-colors"
                        >
                          {service.title}
                        </a>
                      </h2>
                      <p className="text-base sm:text-lg font-medium text-slate-200">
                        {service.subheadline}
                      </p>
                    </div>

                    <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                      {service.description}
                    </p>

                    {service.platforms && (
                      <div className="pt-1">
                        <h3 className="text-sm font-semibold text-white mb-3">
                          Supported E-Commerce Platforms
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {service.platforms.map((platform) => (
                            <div
                              key={platform}
                              className="px-3.5 py-2.5 rounded-lg border border-white/10 bg-white/[0.04] text-sm font-medium text-slate-100"
                            >
                              {platform}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {hasImage && (
                      <div className="pt-2">
                        <h3 className="text-sm font-semibold text-white mb-3">
                          What&apos;s Included
                        </h3>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {service.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2.5 text-sm text-slate-300"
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
                    )}

                    <div className="pt-2 flex flex-wrap items-center gap-3.5">
                      <a
                        href={`#/services/${service.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('services', { service: service.id });
                        }}
                        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                      >
                        <span>
                          {service.id === 'website-app-design' ||
                          service.id === 'ai-video-ads-reels'
                            ? 'View Service & Past Works'
                            : `View ${service.shortTitle}`}
                        </span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('contact', {
                            contactService: service.contactOption,
                          })
                        }
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-200 hover:text-white bg-white/[0.04] hover:bg-white/[0.09] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                      >
                        <span>{service.ctaLabel}</span>
                      </button>
                    </div>
                  </div>

                  {hasImage && service.imagePath ? (
                    <div
                      className={`lg:col-span-5 ${
                        index % 2 === 1 ? 'lg:order-first' : ''
                      }`}
                    >
                      <a
                        href={`#/services/${service.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('services', { service: service.id });
                        }}
                        className="block rounded-xl overflow-hidden border border-white/10 hover:border-blue-500/45 aspect-[4/3] bg-[#070A12] transition-colors"
                      >
                        <SafeImage
                          src={service.imagePath}
                          alt={service.imageAlt || service.title}
                          fallbackTitle={service.title}
                          className="w-full h-full object-cover object-[68%_center]"
                        />
                      </a>
                    </div>
                  ) : (
                    <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-10">
                      <h3 className="text-sm font-semibold text-white mb-4">
                        What&apos;s Included
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-slate-300"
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
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
