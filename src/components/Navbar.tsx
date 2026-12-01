import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES, type PageRoute, type ServiceId } from '../data/astrocore';

interface NavbarProps {
  currentPage: PageRoute;
  activeService?: ServiceId;
  onNavigate: (page: PageRoute, options?: { service?: ServiceId }) => void;
}

export function Navbar({
  currentPage,
  activeService,
  onNavigate,
}: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNav = (page: PageRoute, service?: ServiceId) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(page, service ? { service } : undefined);
  };

  const linkClass = (page: PageRoute) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${
      currentPage === page
        ? 'text-white border-blue-500'
        : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#06080E]/85 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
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

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className={linkClass('home')}
          >
            Home
          </a>

          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('about');
            }}
            className={linkClass('about')}
          >
            About
          </a>

          <div className="relative" ref={dropdownRef}>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 ${
                  currentPage === 'services'
                    ? 'text-white border-blue-500'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {servicesOpen && (
              <div
                role="menu"
                aria-label="Services menu"
                className="absolute left-0 mt-3 w-80 rounded-xl bg-[#0D121E] border border-white/12 shadow-2xl shadow-black/60 p-2 z-50"
              >
                <a
                  href="#/services"
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('services');
                  }}
                  className="block px-3.5 py-2.5 rounded-lg text-xs font-semibold text-blue-400 hover:bg-white/[0.06] transition-colors"
                >
                  All Digital Services
                </a>
                <div className="my-1 border-t border-white/10" />
                {SERVICES.map((service) => {
                  const isActive =
                    currentPage === 'services' && activeService === service.id;
                  return (
                    <a
                      key={service.id}
                      href={`#/services/${service.id}`}
                      role="menuitem"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav('services', service.id);
                      }}
                      className={`block px-3.5 py-2.5 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-blue-400 ${
                        isActive
                          ? 'bg-blue-600/15 text-white'
                          : 'hover:bg-white/[0.06]'
                      }`}
                    >
                      <div
                        className={`text-sm font-medium ${
                          isActive ? 'text-blue-400' : 'text-white'
                        }`}
                      >
                        {service.title}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                        {service.previewDescription}
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#/visibility"
            onClick={(e) => {
              e.preventDefault();
              handleNav('visibility');
            }}
            className={linkClass('visibility')}
          >
            Visibility
          </a>

          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className={linkClass('contact')}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Start Your Project
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-blue-400"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/10 bg-[#0A0E18] px-4 py-4 space-y-1"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-white hover:bg-white/[0.06]"
          >
            Home
          </a>
          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              handleNav('about');
            }}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-white hover:bg-white/[0.06]"
          >
            About
          </a>
          <div className="pt-1 pb-1">
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                handleNav('services');
              }}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-white hover:bg-white/[0.06]"
            >
              Services
            </a>
            <div className="pl-4 mt-1 space-y-1 border-l border-white/10 ml-3">
              {SERVICES.map((service) => {
                const isActive =
                  currentPage === 'services' && activeService === service.id;
                return (
                  <a
                    key={service.id}
                    href={`#/services/${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav('services', service.id);
                    }}
                    className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                      isActive
                        ? 'text-blue-400 bg-white/[0.05] font-medium'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.05]'
                    }`}
                  >
                    {service.title}
                  </a>
                );
              })}
            </div>
          </div>
          <a
            href="#/visibility"
            onClick={(e) => {
              e.preventDefault();
              handleNav('visibility');
            }}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-white hover:bg-white/[0.06]"
          >
            Visibility
          </a>
          <a
            href="#/contact"
            onClick={(e) => {
              e.preventDefault();
              handleNav('contact');
            }}
            className="block px-3 py-2.5 rounded-lg text-base font-medium text-white hover:bg-white/[0.06]"
          >
            Contact
          </a>
          <div className="pt-3">
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                handleNav('contact');
              }}
              className="block w-full text-center px-4 py-3 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-colors"
            >
              Start Your Project
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
