import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ECOMMERCE_PLATFORMS,
  GOOGLE_REVIEWS,
  HERO_SLIDES,
  SERVICES,
  SERVICE_NEEDED_OPTIONS,
  VIDEO_PAST_WORKS,
  WEBSITE_PAST_WORKS,
} from '../data/astrocore';
import {
  buildHash,
  getReviewsForService,
  getServiceById,
  parseRoute,
  resolveServiceNeededOption,
} from './navigation';
import {
  calculateAverageRating,
  formatSlideNumber,
  getInitials,
  getNextSlideIndex,
  getPrevSlideIndex,
  normalizeSlideIndex,
} from './heroSlider';
import {
  createInitialContactValues,
  isValidOptionalUrl,
  normalizeInquiryPayload,
  validateContactForm,
} from './contactValidation';

test('heroSlider helpers wrap cleanly and HERO_SLIDES covers the four core service photos', () => {
  assert.equal(HERO_SLIDES.length, 4);
  assert.deepEqual(
    HERO_SLIDES.map((s) => s.label),
    [
      'AI Video Ads',
      'Social Media Management',
      'Store Setup',
      'Website Design',
    ]
  );
  const uniqueImages = new Set(HERO_SLIDES.map((s) => s.imagePath));
  assert.equal(uniqueImages.size, 4);
  for (const slide of HERO_SLIDES) {
    assert.ok(slide.imagePath.startsWith('/src/assets/images/hero_people_'));
    const matchingService = SERVICES.find(
      (svc) => svc.id === slide.targetService
    );
    assert.equal(matchingService?.imagePath, slide.imagePath);
  }

  assert.equal(getNextSlideIndex(0, 4), 1);
  assert.equal(getNextSlideIndex(3, 4), 0);
  assert.equal(getPrevSlideIndex(0, 4), 3);
  assert.equal(getPrevSlideIndex(2, 4), 1);
  assert.equal(normalizeSlideIndex(-1, 4), 3);
  assert.equal(formatSlideNumber(0), '01');
  assert.equal(formatSlideNumber(3), '04');
});

test('GOOGLE_REVIEWS contains 10 complete reviews with unique people portraits and accurate average rating', () => {
  assert.equal(GOOGLE_REVIEWS.length, 10);
  const uniqueAvatars = new Set<string>();
  for (const review of GOOGLE_REVIEWS) {
    assert.ok(review.author.length > 0);
    assert.ok(review.role.length > 0);
    assert.ok(review.quote.length > 20);
    assert.ok(review.avatarPath.startsWith('/src/assets/images/avatar_'));
    uniqueAvatars.add(review.avatarPath);
    assert.equal(review.rating, 5);
  }
  assert.equal(uniqueAvatars.size, 10);
  assert.equal(calculateAverageRating(GOOGLE_REVIEWS), '5.0');
  assert.equal(getInitials('Hannah Brooks'), 'HB');
});

test('SERVICES includes all five services with complete individual page data and store platforms', () => {
  assert.equal(SERVICES.length, 5);
  assert.deepEqual(
    SERVICES.map((s) => s.id),
    [
      'ai-video-ads-reels',
      'social-media-management',
      'store-setup-fixes',
      'google-visibility',
      'website-app-design',
    ]
  );

  for (const service of SERVICES) {
    assert.ok(service.idealFor.length >= 3);
    assert.ok(service.outcomes.length >= 3);
    assert.equal(service.workflowSteps.length, 4);
    assert.ok(getServiceById(service.id));
    assert.ok(getReviewsForService(service, GOOGLE_REVIEWS).length >= 1);
  }

  const storeService = SERVICES.find((s) => s.id === 'store-setup-fixes');
  assert.ok(storeService?.platforms);
  assert.deepEqual(storeService.platforms, [
    'Shopify',
    'Stan Store',
    'Gumroad',
    'WooCommerce',
    'BigCommerce',
    'Other E-commerce Platforms',
  ]);
  assert.equal(ECOMMERCE_PLATFORMS.length, 6);
  assert.equal(SERVICE_NEEDED_OPTIONS.length, 6);
});

test('WEBSITE_PAST_WORKS provides distinct website portfolio showcases', () => {
  assert.equal(WEBSITE_PAST_WORKS.length, 8);
  assert.deepEqual(
    WEBSITE_PAST_WORKS.map((w) => w.title),
    [
      'Canyons Church',
      'GuruLab',
      'Joy — AI Family Assistant',
      'Yazam 3.0',
      'Civan Lasers',
      'Body Balance Works',
      'Agoo Family Photography',
      'Big Dog Ranch Rescue',
    ]
  );
  const uniquePaths = new Set<string>();
  for (const work of WEBSITE_PAST_WORKS) {
    assert.ok(work.title.length > 0);
    assert.ok(work.clientType.length > 0);
    assert.ok(work.summary.length > 20);
    assert.ok(work.imagePath.startsWith('/assets/aistudio/'));
    uniquePaths.add(work.imagePath);
  }
  assert.equal(uniquePaths.size, 8);
});

test('VIDEO_PAST_WORKS provides all 4 promotional video ads with distinct media and poster paths', () => {
  assert.equal(VIDEO_PAST_WORKS.length, 4);
  const videoService = getServiceById('ai-video-ads-reels');
  assert.equal(videoService?.title, 'AI Video Ads & Promotional Videos');
  assert.equal(videoService?.contactOption, 'AI Video Ads & Promotional Videos');

  const uniqueVideos = new Set<string>();
  const uniquePosters = new Set<string>();
  for (const work of VIDEO_PAST_WORKS) {
    assert.ok(work.title.length > 0);
    assert.ok(work.category.length > 0);
    assert.ok(/^\d+:\d{2}$/.test(work.duration));
    assert.ok(work.summary.length > 20);
    assert.ok(work.videoPath.startsWith('/assets/aistudio/'));
    assert.ok(work.videoPath.endsWith('.mp4'));
    assert.ok(work.posterPath.startsWith('/assets/aistudio/posters/'));
    uniqueVideos.add(work.videoPath);
    uniquePosters.add(work.posterPath);
  }
  assert.equal(uniqueVideos.size, 4);
  assert.equal(uniquePosters.size, 4);
});

test('parseRoute resolves all top-level pages and falls back safely', () => {
  assert.deepEqual(parseRoute(''), { page: 'home' });
  assert.deepEqual(parseRoute('#/'), { page: 'home' });
  assert.deepEqual(parseRoute('#/about'), { page: 'about' });
  assert.deepEqual(parseRoute('#/services'), { page: 'services' });
  assert.deepEqual(parseRoute('#/visibility'), { page: 'visibility' });
  assert.deepEqual(parseRoute('#/contact'), { page: 'contact' });
  assert.deepEqual(parseRoute('#/unknown-route'), { page: 'home' });
});

test('parseRoute resolves dedicated individual service routes and legacy query routes', () => {
  assert.deepEqual(parseRoute('#/services/ai-video-ads-reels'), {
    page: 'services',
    serviceFocus: 'ai-video-ads-reels',
  });
  assert.deepEqual(parseRoute('#/services/website-app-design'), {
    page: 'services',
    serviceFocus: 'website-app-design',
  });
  assert.deepEqual(parseRoute('#/services?service=store-setup-fixes'), {
    page: 'services',
    serviceFocus: 'store-setup-fixes',
  });
  assert.deepEqual(parseRoute('#/services/non-existent'), {
    page: 'services',
  });
  assert.deepEqual(parseRoute('#/contact?service=GEO'), {
    page: 'contact',
    preselectedService: 'Google Visibility: SEO, AEO and GEO Setup',
  });
  assert.deepEqual(parseRoute('#/contact?service=store-setup-fixes'), {
    page: 'contact',
    preselectedService: 'Store Setup and Fixes for Online Sellers',
  });
});

test('buildHash formats individual service routes and contact query routes cleanly', () => {
  assert.equal(buildHash('home'), '#/');
  assert.equal(buildHash('about'), '#/about');
  assert.equal(buildHash('services'), '#/services');
  assert.equal(
    buildHash('services', { service: 'ai-video-ads-reels' }),
    '#/services/ai-video-ads-reels'
  );
  assert.equal(
    buildHash('services', { service: 'website-app-design' }),
    '#/services/website-app-design'
  );
  assert.equal(
    buildHash('contact', { service: 'Website and App Design' }),
    '#/contact?service=Website+and+App+Design'
  );
});

test('resolveServiceNeededOption matches IDs, visibility aliases, legacy video aliases, and exact option strings', () => {
  assert.equal(
    resolveServiceNeededOption('ai-video-ads-reels'),
    'AI Video Ads & Promotional Videos'
  );
  assert.equal(
    resolveServiceNeededOption('AI Video Ads and Reels'),
    'AI Video Ads & Promotional Videos'
  );
  assert.equal(
    resolveServiceNeededOption('SEO'),
    'Google Visibility: SEO, AEO and GEO Setup'
  );
  assert.equal(
    resolveServiceNeededOption('Website and App Design'),
    'Website and App Design'
  );
  assert.equal(resolveServiceNeededOption('non-existent'), undefined);
});

test('validateContactForm rejects empty or invalid submissions and accepts valid ones', () => {
  const empty = createInitialContactValues();
  const emptyResult = validateContactForm(empty);
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.serviceNeeded);
  assert.ok(emptyResult.errors.projectDetails);

  const badUrlAndEmail = {
    ...empty,
    fullName: 'Maya Lin',
    email: 'not-an-email',
    serviceNeeded: 'Store Setup and Fixes for Online Sellers',
    websiteUrl: 'invalid-host',
    projectDetails: 'We need Shopify setup and mobile checkout fixes.',
  };
  const badResult = validateContactForm(badUrlAndEmail);
  assert.equal(badResult.isValid, false);
  assert.ok(badResult.errors.email);
  assert.ok(badResult.errors.websiteUrl);

  const valid = {
    ...badUrlAndEmail,
    email: 'maya@example.com',
    websiteUrl: 'example.com',
    budgetRange: '$2,500 – $5,000',
    preferredContactMethod: 'Email',
  };
  const validResult = validateContactForm(valid);
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});

  const normalized = normalizeInquiryPayload(valid);
  assert.equal(normalized.websiteUrl, 'https://example.com');
  assert.equal(isValidOptionalUrl(''), true);
});
