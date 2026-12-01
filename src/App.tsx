import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { PageRoute, ServiceId } from './data/astrocore';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { VisibilityPage } from './pages/VisibilityPage';
import {
  buildHash,
  getServiceById,
  parseRoute,
  type ParsedRoute,
} from './utils/navigation';

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'AstroCore — Build. Grow. Get Seen.',
  about: 'About — AstroCore',
  services: 'Services — AstroCore',
  visibility: 'Visibility (SEO · AEO · GEO) — AstroCore',
  contact: 'Contact — AstroCore',
};

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRoute(window.location.hash));
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'services' && route.serviceFocus) {
      const service = getServiceById(route.serviceFocus);
      document.title = service
        ? `${service.title} — AstroCore`
        : PAGE_TITLES.services;
    } else {
      document.title = PAGE_TITLES[route.page];
    }
    window.scrollTo(0, 0);
  }, [route.page, route.serviceFocus]);

  const handleNavigate = useCallback(
    (
      page: PageRoute,
      options?: { service?: ServiceId; contactService?: string }
    ) => {
      const targetService =
        page === 'contact' ? options?.contactService : options?.service;
      const nextHash = buildHash(
        page,
        targetService ? { service: targetService } : undefined
      );

      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        setRoute(parseRoute(nextHash));
        window.scrollTo(0, 0);
      }
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#06080E] text-slate-100">
      <Navbar
        currentPage={route.page}
        activeService={route.serviceFocus}
        onNavigate={(page, options) => handleNavigate(page, options)}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            onNavigate={(page, options) => handleNavigate(page, options)}
          />
        )}
        {route.page === 'about' && (
          <AboutPage onNavigate={(page) => handleNavigate(page)} />
        )}
        {route.page === 'services' && route.serviceFocus && (
          <ServiceDetailPage
            serviceId={route.serviceFocus}
            onNavigate={(page, options) => handleNavigate(page, options)}
          />
        )}
        {route.page === 'services' && !route.serviceFocus && (
          <ServicesPage
            onNavigate={(page, options) => handleNavigate(page, options)}
          />
        )}
        {route.page === 'visibility' && (
          <VisibilityPage
            onNavigate={(page, options) => handleNavigate(page, options)}
          />
        )}
        {route.page === 'contact' && (
          <ContactPage preselectedService={route.preselectedService} />
        )}
      </main>

      <Footer
        onNavigate={(page, options) => handleNavigate(page, options)}
      />
    </div>
  );
}
