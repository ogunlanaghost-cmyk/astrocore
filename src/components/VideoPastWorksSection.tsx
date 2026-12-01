import { useEffect, useState } from 'react';
import { Maximize2, Play, X } from 'lucide-react';
import { VIDEO_PAST_WORKS, type VideoPastWork } from '../data/astrocore';
import { SafeImage } from './SafeImage';

export function VideoPastWorksSection() {
  const [playingInlineId, setPlayingInlineId] = useState<string | null>(null);
  const [activeLightbox, setActiveLightbox] = useState<VideoPastWork | null>(
    null
  );

  useEffect(() => {
    if (!activeLightbox) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveLightbox(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeLightbox]);

  const handleOpenLightbox = (work: VideoPastWork) => {
    setPlayingInlineId(null);
    setActiveLightbox(work);
  };

  return (
    <>
      <section
        id="video-past-works"
        aria-labelledby="video-past-works-heading"
        className="scroll-mt-20 relative bg-gradient-to-b from-[#090E1A] via-[#0B1120] to-[#090E1A] py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_48%_at_22%_45%,_rgba(37,99,235,0.08),_transparent_70%)]"
        />

        <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-blue-400">
                Selected Video Campaigns
              </p>
              <h2
                id="video-past-works-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance"
              >
                Past Works.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Recent AI video ads and promotional commercials produced for
                local services, mobile apps, and e-commerce brands.
              </p>
            </div>

            <p className="text-xs font-medium text-slate-400 tabular-nums shrink-0">
              {VIDEO_PAST_WORKS.length} Featured Video Ads · Play inline or open
              theater view
            </p>
          </div>

          <div
            data-testid="video-past-works-grid"
            className="grid grid-cols-1 md:grid-cols-2 gap-7"
          >
            {VIDEO_PAST_WORKS.map((work, index) => {
              const isPlayingInline = playingInlineId === work.id;

              return (
                <article
                  key={work.id}
                  data-testid="video-past-work-card"
                  className="group rounded-2xl border border-white/10 bg-[#0E1525]/90 overflow-hidden flex flex-col justify-between hover:border-blue-500/45 transition-colors"
                >
                  <div>
                    <div className="relative w-full aspect-video overflow-hidden border-b border-white/10 bg-[#070A12]">
                      {isPlayingInline ? (
                        <video
                          key={work.videoPath}
                          src={work.videoPath}
                          poster={work.posterPath}
                          controls
                          autoPlay
                          playsInline
                          preload="metadata"
                          aria-label={`${work.title} promotional video player`}
                          className="w-full h-full object-cover bg-black"
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingInlineId(work.id)}
                          aria-label={`Play ${work.title}`}
                          className="relative block w-full h-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-400"
                        >
                          <SafeImage
                            src={work.posterPath}
                            alt={work.posterAlt}
                            fallbackTitle={work.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06080E]/80 via-[#06080E]/20 to-transparent"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center"
                          >
                            <span className="w-14 h-14 rounded-full bg-blue-600/95 group-hover:bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-black/50 transition-transform duration-200 group-hover:scale-105">
                              <Play className="w-6 h-6 fill-current ml-0.5" />
                            </span>
                          </span>
                          <span className="absolute bottom-3 left-3.5 text-xs font-medium text-slate-200">
                            Watch Ad
                          </span>
                          <span className="absolute bottom-3 right-3.5 font-mono text-xs font-medium text-slate-100 tabular-nums bg-[#06080E]/80 px-2 py-0.5 rounded">
                            {work.duration}
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="p-7 sm:p-8">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-3">
                        <span className="font-mono font-semibold text-blue-400 tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{work.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {work.duration}
                        </span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {work.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {work.summary}
                      </p>

                      <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs font-medium text-slate-400">
                          {work.deliverables}
                        </p>

                        <button
                          type="button"
                          onClick={() => handleOpenLightbox(work)}
                          aria-label={`Open theater view for ${work.title}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                        >
                          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Theater View</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Lightbox Theater Modal */}
      {activeLightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightbox.title} video theater player`}
          onClick={() => setActiveLightbox(null)}
          className="fixed inset-0 z-50 bg-[#05070C]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl rounded-2xl border border-white/15 bg-[#0C1220] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {activeLightbox.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {activeLightbox.category} · {activeLightbox.duration} ·{' '}
                  {activeLightbox.deliverables}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close video player"
                onClick={() => setActiveLightbox(null)}
                className="w-10 h-10 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center text-slate-200 hover:text-white transition-colors shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-black aspect-video max-h-[76vh] w-full flex items-center justify-center">
              <video
                key={activeLightbox.videoPath}
                src={activeLightbox.videoPath}
                poster={activeLightbox.posterPath}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
