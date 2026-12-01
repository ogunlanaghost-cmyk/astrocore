import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  HERO_SLIDES,
  type PageRoute,
  type ServiceId,
} from '../data/astrocore';
import { formatSlideNumber, getNextSlideIndex } from '../utils/heroSlider';
import { SafeImage } from './SafeImage';

interface HeroBackgroundSliderProps {
  onNavigate: (
    page: PageRoute,
    options?: { service?: ServiceId; contactService?: string }
  ) => void;
}

const AUTO_SCROLL_INTERVAL_MS = 3800;

export function HeroBackgroundSlider({
  onNavigate,
}: HeroBackgroundSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => getNextSlideIndex(prev, HERO_SLIDES.length));
    }, AUTO_SCROLL_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="AstroCore digital growth studio"
      data-active-slide={activeIndex}
      className="relative min-h-[640px] sm:min-h-[700px] lg:min-h-[760px] flex flex-col justify-between overflow-hidden bg-[#06080E]"
    >
      {/* Full-Bleed Automatically Scrolling Service Photography Track */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="flex h-full w-full transition-transform duration-1000 ease-in-out will-change-transform"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {HERO_SLIDES.map((slide) => (
            <div key={slide.id} className="w-full h-full shrink-0 relative">
              <SafeImage
                src={slide.imagePath}
                alt={slide.imageAlt}
                fallbackTitle={slide.label}
                className="w-full h-full object-cover object-[72%_center] sm:object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Measured Contrast Scrims + Seamless Bottom Blend into Services */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#06080E]/92 via-[#06080E]/68 to-[#06080E]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06080E]/40 via-transparent to-[#090E1A]"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-20 sm:pt-24 lg:pt-28 pb-12">
          <div className="max-w-2xl space-y-6">
            <p className="text-sm font-medium text-blue-400 tracking-wide">
              AI-powered. Strategy-driven. Built for growth.
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.06] text-white text-balance">
              Turn Your Digital Presence Into Your Growth Engine.
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              AstroCore helps businesses create attention-grabbing content,
              manage their social presence, optimize their online stores, and
              get discovered across Google and AI-powered search.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#06080E]/65 hover:bg-[#0D1322]/90 border border-white/20 backdrop-blur-sm rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>Explore Services</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Auto-Advancing Service Progress Strip (No Sliding Arrows) */}
      <div className="relative z-10 border-t border-white/10 bg-[#06080E]/60 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={slide.id}
                  data-slide-indicator={isActive ? 'active' : 'inactive'}
                  className="space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums transition-colors ${
                        isActive ? 'text-blue-400' : 'text-slate-500'
                      }`}
                    >
                      {formatSlideNumber(index)}
                    </span>
                    <div className="h-0.5 flex-1 rounded-full bg-white/15 overflow-hidden">
                      <div
                        className={`h-full bg-blue-500 transition-all duration-700 ${
                          isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                        }`}
                      />
                    </div>
                  </div>
                  <p
                    className={`text-xs sm:text-sm font-semibold truncate transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400'
                    }`}
                  >
                    {slide.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
