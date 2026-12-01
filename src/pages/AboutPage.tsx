import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Pause, Play } from 'lucide-react';
import {
  ABOUT_MISSION_FOCUS,
  ABOUT_VALUES,
  type PageRoute,
} from '../data/astrocore';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (prefersReduced) {
      videoEl.pause();
      setIsPlaying(false);
    } else {
      videoEl.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      videoEl.play().catch(() => {});
      setIsPlaying(true);
    } else {
      videoEl.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="bg-[#06080E] text-slate-100">
      {/* About Video Hero */}
      <section className="relative min-h-[520px] sm:min-h-[560px] flex items-center overflow-hidden bg-[#06080E]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/src/assets/images/about_hero_studio_1795020439626.jpg"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/videos/about-hero.webm" type="video/webm" />
          <source src="/videos/about-hero.mp4" type="video/mp4" />
        </video>

        {/* Measured Contrast Scrim + Seamless Bottom Blend */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#06080E]/90 via-[#06080E]/70 to-[#06080E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#06080E]/40 via-transparent to-[#090E1A]"
        />

        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-24 sm:py-28">
          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-blue-400">
              About AstroCore
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white text-balance">
              We Build the Digital Core Behind Growing Businesses.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              AstroCore was created to help businesses navigate a rapidly
              changing digital world through smarter content, AI-powered
              solutions, and modern visibility strategies.
            </p>
          </div>

          <div className="mt-10 flex items-center justify-end">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#06080E]/75 hover:bg-[#0B101B] border border-white/15 text-xs font-medium text-slate-200 backdrop-blur-sm transition-colors focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause video</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Play video</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-gradient-to-b from-[#090E1A] via-[#0B111F] to-[#080C17] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-semibold text-blue-400">Philosophy</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Our Mission
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                AstroCore exists to help businesses build a stronger, unified
                digital foundation—instead of producing random content or
                running disconnected marketing activities that fail to compound.
              </p>
              <p className="text-base text-slate-300 leading-relaxed">
                By bringing creative content production, storefront engineering,
                social execution, web &amp; app design, and modern search
                optimization together, we give businesses a clear system
                designed for lasting discovery.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-white/10 bg-[#0E1525]/85 p-7 sm:p-8">
                <h3 className="font-display text-lg font-bold text-white mb-6">
                  What Every Engagement Focuses On
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ABOUT_MISSION_FOCUS.map((focusItem) => (
                    <li
                      key={focusItem}
                      className="flex items-start gap-3 text-sm font-medium text-slate-200"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-md bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                      <span>{focusItem}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="bg-gradient-to-b from-[#080C17] via-[#0A0F1D] to-[#06080E] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-sm font-semibold text-blue-400">Principles</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What We Believe
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABOUT_VALUES.map((val, index) => (
              <div
                key={val.title}
                className="rounded-2xl border border-white/10 bg-[#0E1525]/80 p-7"
              >
                <span className="font-mono text-xs font-semibold text-blue-400 tabular-nums">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About CTA */}
      <section className="bg-gradient-to-b from-[#06080E] to-[#05070C] py-20 sm:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0D1424] to-[#090D18] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Let&apos;s Build Something That Gets Seen.
              </h2>
              <p className="text-base text-slate-300">
                Build. Grow. Get Seen. Partner with AstroCore to align your
                content, storefront, design, and search visibility.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              <span>Work With AstroCore</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
