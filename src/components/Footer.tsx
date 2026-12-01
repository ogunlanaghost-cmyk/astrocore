import type { PageRoute, ServiceId } from '../data/astrocore';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: { service?: ServiceId }) => void;
}

const FOOTER_SERVICES: Array<{
  label: string;
  page: PageRoute;
  service?: ServiceId;
}> = [
  {
    label: 'AI Video Ads & Promos',
    page: 'services',
    service: 'ai-video-ads-reels',
  },
  {
    label: 'Social Media Management',
    page: 'services',
    service: 'social-media-management',
  },
  {
    label: 'Store Setup & Fixes',
    page: 'services',
    service: 'store-setup-fixes',
  },
  {
    label: 'SEO, AEO & GEO Setup',
    page: 'services',
    service: 'google-visibility',
  },
  {
    label: 'Website & App Design',
    page: 'services',
    service: 'website-app-design',
  },
];

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = 2026;

  return (
    <footer className="bg-[#05070C] text-slate-300 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="2"
                  width="20"
                  height="20"
                  rx="5"
                  stroke="#3B82F6"
                  strokeWidth="1.75"
                />
                <path
                  d="M12 6.5L16.75 16.5H14.2L12 11.4L9.8 16.5H7.25L12 6.5Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span className="font-display">AstroCore</span>
            </a>
            <p className="text-base font-medium text-white">
              Build. Grow. Get Seen.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              AI-powered digital growth studio helping businesses build stronger
              content, storefronts, and search visibility.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-sm font-semibold text-white">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { label: 'Home', page: 'home' },
                  { label: 'About', page: 'about' },
                  { label: 'Services', page: 'services' },
                  { label: 'Visibility', page: 'visibility' },
                  { label: 'Contact', page: 'contact' },
                ] as const
              ).map((item) => (
                <li key={item.page}>
                  <a
                    href={item.page === 'home' ? '#/' : `#/${item.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.page);
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <a
                    href={
                      item.service
                        ? `#/${item.page}/${item.service}`
                        : `#/${item.page}`
                    }
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(
                        item.page,
                        item.service ? { service: item.service } : undefined
                      );
                    }}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white">Connect</h2>
            <div className="flex items-center gap-3">
              {/* Instagram */}
              <a
                href="#/contact"
                aria-label="AstroCore on Instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-blue-500/40 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#/contact"
                aria-label="AstroCore on Facebook"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-blue-500/40 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#/contact"
                aria-label="AstroCore on LinkedIn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-blue-500/40 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              {/* TikTok */}
              <a
                href="#/contact"
                aria-label="AstroCore on TikTok"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] hover:border-blue-500/40 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ready to discuss a project?{' '}
              <a
                href="#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="inline-block whitespace-nowrap text-blue-400 hover:text-blue-300 underline underline-offset-4"
              >
                Start Your Project
              </a>
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} AstroCore. All rights reserved.</p>
          <p>AI-powered. Strategy-driven. Built for growth.</p>
        </div>
      </div>
    </footer>
  );
}
