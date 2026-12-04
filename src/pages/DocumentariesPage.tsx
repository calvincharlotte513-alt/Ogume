import React, { useState } from 'react';
import { Film, Maximize2, Play, ShieldCheck, Subtitles, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHeritageData } from '../context/HeritageDataContext';
import { DocumentaryItem } from '../types/heritage';

interface DocumentariesPageProps {
  onNavigate: (path: string) => void;
}

function getSafeYouTubeEmbed(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname.includes('youtube.com') ||
      parsed.hostname.includes('youtu.be')
    ) {
      let videoId = '';
      if (parsed.hostname.includes('youtu.be')) {
        videoId = parsed.pathname.replace('/', '');
      } else if (parsed.pathname.includes('/embed/')) {
        videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0] || '';
      } else {
        videoId = parsed.searchParams.get('v') || '';
      }
      if (/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export const DocumentariesPage: React.FC<DocumentariesPageProps> = ({ onNavigate }) => {
  const { documentaries } = useHeritageData();
  const { isEditorialStaff } = useAuth();
  const [collection, setCollection] = useState<string>('All');
  const published = documentaries.filter((d) => d.status === 'published');
  const [activeDoc, setActiveDoc] = useState<DocumentaryItem | null>(published[0] || null);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [theaterFull, setTheaterFull] = useState(false);

  const collections = [
    'All',
    'Festival Chronicles',
    'Elder Testimonies',
    'Traditional Music & Ukele',
    'Leadership & Institutions',
    'Community Heritage',
  ];

  const filtered =
    collection === 'All'
      ? published
      : published.filter((d) => d.collectionName === collection);

  const current = activeDoc || filtered[0] || published[0];
  const embedUrl = current?.sourceType === 'youtube' ? getSafeYouTubeEmbed(current.videoUrl) : null;
  const related = published.filter((d) => d.id !== current?.id);

  return (
    <div className="bg-transparent text-[#FBF9F5] min-h-screen pb-24">
      <section className="bg-[#121210]/55 backdrop-blur-sm py-14 md:py-20 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-4">
          <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
            <Film className="w-3.5 h-3.5" />
            <span>Ogume Documentary Cinema</span>
          </p>
          <h1 className="museum-page-title tracking-[-0.005em]">
            Video Documentaries & Elder Testimonies
          </h1>
          <p className="text-base text-[#FBF9F5]/85 max-w-2xl leading-[1.7]">
            Authorized documentary films, elder historical testimonies, festival recordings, and
            Egu Ukele performances. Copyrighted or unverified third-party footage is never
            republished without explicit permission.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 space-y-12">
        {/* Collection Filter */}
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#121210]/62 backdrop-blur-md p-1.5 border border-white/15 w-fit">
          {collections.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCollection(c)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                collection === c
                  ? 'bg-[#C59B4F] text-[#121210]'
                  : 'text-[#FBF9F5]/80 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Main Theater Player */}
        {current && (
          <div
            className={
              theaterFull
                ? 'fixed inset-0 z-50 bg-black p-4 md:p-8 flex flex-col justify-between overflow-y-auto'
                : 'grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl md:rounded-3xl border border-white/15 bg-[#121210]/64 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.28)] p-5 md:p-8'
            }
          >
            {theaterFull && (
              <div className="flex items-center justify-between pb-4">
                <p className="font-serif text-xl text-[#C59B4F]">{current.title}</p>
                <button
                  type="button"
                  onClick={() => setTheaterFull(false)}
                  className="p-2 rounded-lg border border-white/25 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            )}

            <div className={theaterFull ? 'flex-1 flex flex-col justify-center' : 'lg:col-span-8'}>
              <div className="relative aspect-video w-full rounded-xl bg-black border border-white/10 overflow-hidden">
                {embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title={current.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="w-full h-full"
                  />
                ) : current.sourceType === 'direct' && current.videoUrl ? (
                  <video
                    src={current.videoUrl}
                    poster={current.thumbnailUrl}
                    controls
                    playsInline
                    className="w-full h-full"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <img
                      src={current.thumbnailUrl}
                      alt={current.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-45"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/45">
                      <div className="w-14 h-14 rounded-xl border border-[#C59B4F] flex items-center justify-center mb-4 text-[#C59B4F]">
                        <Play className="w-6 h-6" />
                      </div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C59B4F]">
                        Archival Screening Slot · {current.permissionStatus.replace(/_/g, ' ')}
                      </p>
                      <h2 className="font-serif text-2xl md:text-3xl font-semibold mt-2 max-w-lg">
                        {current.title}
                      </h2>
                      <p className="text-xs text-[#FBF9F5]/75 mt-2 max-w-md">
                        Awaiting verified YouTube embed URL or directly uploaded Ogume film from
                        the Documentary Curators or Memory Project.
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3 justify-center">
                        <button
                          type="button"
                          onClick={() => onNavigate('/memory-project')}
                          className="px-4 py-2 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold cursor-pointer"
                        >
                          Submit Authorized Footage
                        </button>
                        {isEditorialStaff && (
                          <button
                            type="button"
                            onClick={() => onNavigate('/admin')}
                            className="px-4 py-2 rounded-lg border border-white/25 text-xs cursor-pointer"
                          >
                            Attach Video in Admin CMS
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-center gap-3 text-[#FBF9F5]/75">
                  <span>{current.collectionName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{current.village}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{current.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSubtitles((s) => !s)}
                    className="px-3 py-1.5 rounded-lg border border-white/20 hover:border-[#C59B4F] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Subtitles className="w-3.5 h-3.5 text-[#C59B4F]" />
                    <span>{showSubtitles ? 'Hide Transcript' : 'Show Transcript'}</span>
                  </button>
                  {!theaterFull && (
                    <button
                      type="button"
                      onClick={() => setTheaterFull(true)}
                      className="px-3 py-1.5 rounded-lg border border-white/20 hover:border-[#C59B4F] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#C59B4F]" />
                      <span>Full Screen</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {!theaterFull && (
              <div className="lg:col-span-4 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <h2 className="font-serif text-3xl font-medium tracking-[-0.005em] leading-snug">
                    {current.title}
                  </h2>
                  <p className="text-sm text-[#FBF9F5]/85 leading-[1.7]">
                    {current.description}
                  </p>

                  <div className="pt-3 border-t border-white/10 text-xs space-y-2">
                    <p className="text-[#C59B4F] font-medium">
                      Speaker / Director: {current.speakerOrDirector}
                    </p>
                    <p className="text-[#FBF9F5]/72 inline-flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C59B4F]" />
                      <span>Rights: {current.permissionStatus.replace(/_/g, ' ')}</span>
                    </p>
                  </div>

                  {showSubtitles && current.subtitlesSummary && (
                    <div className="p-4 rounded-xl bg-[#121210]/70 border border-white/10 space-y-1.5">
                      <p className="museum-kicker text-[#C59B4F]">
                        Subtitles & Chapter Transcript Notes
                      </p>
                      <p className="text-xs text-[#FBF9F5]/85 leading-relaxed">
                        {current.subtitlesSummary}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Related Documentaries Grid */}
        <div className="space-y-6 pt-4">
          <h3 className="font-serif text-3xl font-medium tracking-[-0.005em]">Documentary Collection</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(filtered.length > 0 ? filtered : related).map((doc) => {
              const isSelected = current?.id === doc.id;
              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => setActiveDoc(doc)}
                  className={`text-left rounded-2xl border p-5 backdrop-blur-md transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#121210]/76 border-[#C59B4F]'
                      : 'bg-[#121210]/58 border-white/15 hover:border-white/35'
                  }`}
                >
                  <div className="aspect-video rounded-xl overflow-hidden bg-black mb-4 relative">
                    <img
                      src={doc.thumbnailUrl}
                      alt={doc.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85"
                    />
                  </div>
                  <p className="museum-kicker text-[#C59B4F]">
                    {doc.collectionName} · <span className="tabular-nums">{doc.year}</span>
                  </p>
                  <h4 className="font-serif text-xl font-medium tracking-[-0.005em] mt-1.5 text-[#FBF9F5]">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-[#FBF9F5]/72 mt-2 line-clamp-2">{doc.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
