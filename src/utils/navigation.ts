import type {
  GoogleReview,
  PageRoute,
  ServiceId,
  ServiceItem,
} from '../data/astrocore';
import { SERVICES, SERVICE_NEEDED_OPTIONS } from '../data/astrocore';

export interface ParsedRoute {
  page: PageRoute;
  serviceFocus?: ServiceId;
  preselectedService?: string;
}

const VALID_PAGES: ReadonlySet<PageRoute> = new Set([
  'home',
  'about',
  'services',
  'visibility',
  'contact',
]);

const VALID_SERVICES: ReadonlySet<ServiceId> = new Set(
  SERVICES.map((service) => service.id)
);

const VISIBILITY_ALIASES = new Set([
  'seo',
  'aeo',
  'geo',
  'google visibility',
  'google visibility: seo, aeo and geo setup',
]);

export function parseRoute(hashOrPath: string): ParsedRoute {
  const cleaned = hashOrPath.replace(/^#/, '').trim();
  if (!cleaned || cleaned === '/') {
    return { page: 'home' };
  }

  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const segments = rawPath
    .replace(/^\/+|\/+$/g, '')
    .toLowerCase()
    .split('/')
    .filter(Boolean);

  const primarySegment = (segments[0] ?? 'home') as PageRoute;
  const subSegment = segments[1] ?? '';
  const page: PageRoute = VALID_PAGES.has(primarySegment)
    ? primarySegment
    : 'home';

  const params = new URLSearchParams(rawQuery);
  const serviceParam = params.get('service')?.trim().toLowerCase() ?? '';

  if (page === 'services') {
    if (subSegment && VALID_SERVICES.has(subSegment as ServiceId)) {
      return { page, serviceFocus: subSegment as ServiceId };
    }
    if (serviceParam && VALID_SERVICES.has(serviceParam as ServiceId)) {
      return { page, serviceFocus: serviceParam as ServiceId };
    }
    return { page };
  }

  if (page === 'contact' && serviceParam) {
    const matchedOption = resolveServiceNeededOption(serviceParam);
    return {
      page,
      preselectedService: matchedOption,
    };
  }

  return { page };
}

const VIDEO_ADS_ALIASES = new Set([
  'ai video ads',
  'ai video ads and reels',
  'ai video ads & reels',
  'ai video ads & promotional videos',
  'promotional videos',
]);

export function resolveServiceNeededOption(input: string): string | undefined {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return undefined;

  if (VISIBILITY_ALIASES.has(normalized)) {
    return 'Google Visibility: SEO, AEO and GEO Setup';
  }

  if (VIDEO_ADS_ALIASES.has(normalized)) {
    return 'AI Video Ads & Promotional Videos';
  }

  const byId = SERVICES.find((s) => s.id === normalized);
  if (byId) return byId.contactOption;

  const exactOption = SERVICE_NEEDED_OPTIONS.find(
    (opt) => opt.toLowerCase() === normalized
  );
  if (exactOption) return exactOption;

  return undefined;
}

export function buildHash(
  page: PageRoute,
  options?: { service?: string }
): string {
  if (page === 'home') {
    return '#/';
  }

  if (
    page === 'services' &&
    options?.service &&
    VALID_SERVICES.has(options.service as ServiceId)
  ) {
    return `#/services/${options.service}`;
  }

  const base = `#/${page}`;
  if (options?.service) {
    const params = new URLSearchParams({ service: options.service });
    return `${base}?${params.toString()}`;
  }
  return base;
}

export function getServiceById(serviceId: ServiceId): ServiceItem | undefined {
  return SERVICES.find((service) => service.id === serviceId);
}

export function getReviewsForService(
  service: ServiceItem,
  reviews: readonly GoogleReview[]
): GoogleReview[] {
  const matchSet = new Set(
    service.reviewMatchKeywords.map((label) => label.toLowerCase())
  );
  const matched = reviews.filter((review) =>
    matchSet.has(review.service.toLowerCase())
  );
  return matched.length > 0 ? matched : reviews.slice(0, 2);
}
