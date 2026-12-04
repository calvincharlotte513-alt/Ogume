import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Lock,
  MapPin,
  SlidersHorizontal,
  Volume2,
} from 'lucide-react';
import {
  GENERATED_ASSETS,
  INITIAL_TIMELINE,
  UKWUANI_PHRASES,
} from '../data/ogumeData';
import { useHeritageData } from '../context/HeritageDataContext';
import { EpistemicClassification } from '../types/heritage';

const EPISTEMIC_LABELS: Record<EpistemicClassification, string> = {
  documented_history: 'Documented History',
  oral_tradition: 'Oral Tradition',
  community_account: 'Community Account',
  contemporary_interpretation: 'Contemporary Interpretation',
};

/* 1. INTERACTIVE HISTORICAL TIMELINE */
export const InteractiveTimeline: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | EpistemicClassification>('all');
  const filtered =
    filter === 'all'
      ? INITIAL_TIMELINE
      : INITIAL_TIMELINE.filter((m) => m.epistemicClassification === filter);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_TIMELINE[0].id);

  const activeItem =
    filtered.find((m) => m.id === selectedId) || filtered[0] || INITIAL_TIMELINE[0];
  const activeIdx = filtered.findIndex((m) => m.id === activeItem.id);

  return (
    <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/10">
        <div>
          <p className="museum-kicker text-[#5B3212]">
            Chronological Archive
          </p>
          <h3 className="text-2xl md:text-3xl font-serif font-medium mt-1 text-[#121210]">
            Interactive Historical Timeline of Ogume
          </h3>
        </div>
        <div className="flex flex-wrap gap-1.5 bg-[#FBF9F5]/46 p-1 rounded-xl border border-white/40">
          {(
            [
              ['all', 'All Eras'],
              ['documented_history', 'Documented'],
              ['oral_tradition', 'Oral Tradition'],
              ['community_account', 'Community'],
              ['contemporary_interpretation', 'Contemporary'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                setFilter(val);
                const next =
                  val === 'all'
                    ? INITIAL_TIMELINE[0]
                    : INITIAL_TIMELINE.find((m) => m.epistemicClassification === val);
                if (next) setSelectedId(next.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                filter === val
                  ? 'bg-[#121210] text-[#FBF9F5]'
                  : 'text-[#121210]/80 hover:text-[#121210]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Horizontal Milestone Rail */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 py-6 border-b border-black/10">
        {filtered.map((item, idx) => {
          const isActive = item.id === activeItem.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#121210] text-[#FBF9F5] border-[#121210]'
                  : 'bg-[#FBF9F5]/44 text-[#121210] border-white/40 hover:border-[#A47E3B]'
              }`}
            >
              <p
                className={`font-mono text-[11px] tabular-nums ${
                  isActive ? 'text-[#C59B4F]' : 'text-[#5B3212]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')} · {item.yearRange}
              </p>
              <p className="font-serif text-lg font-medium mt-1.5 leading-snug">
                {item.eraLabel}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Era Detail */}
      <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B3212]">
            <span className="font-mono tabular-nums">{activeItem.yearRange}</span>
            <span aria-hidden="true">·</span>
            <span>{EPISTEMIC_LABELS[activeItem.epistemicClassification]}</span>
          </div>
          <h4 className="text-2xl md:text-3xl font-serif font-medium text-[#121210]">
            {activeItem.title}
          </h4>
          <p className="text-[16px] text-[#121210]/90 leading-[1.78] max-w-prose">
            {activeItem.summary}
          </p>
        </div>

        <div className="lg:col-span-4 rounded-xl bg-[#FBF9F5]/44 border border-white/40 p-5 space-y-4">
          <p className="museum-kicker text-[#5B3212]">
            Citation & Verification
          </p>
          <p className="text-xs text-[#121210]/85 leading-relaxed">{activeItem.citation}</p>
          <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => activeIdx > 0 && setSelectedId(filtered[activeIdx - 1].id)}
                aria-label="Previous Timeline Era"
                className="p-2 rounded-lg border border-black/15 disabled:opacity-35 hover:border-[#121210] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={activeIdx >= filtered.length - 1}
                onClick={() =>
                  activeIdx < filtered.length - 1 && setSelectedId(filtered[activeIdx + 1].id)
                }
                aria-label="Next Timeline Era"
                className="p-2 rounded-lg border border-black/15 disabled:opacity-35 hover:border-[#121210] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/memory-project')}
              className="text-xs font-semibold text-[#153827] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Submit Era Record</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. INTERACTIVE TOPOGRAPHIC MAP OF OGUME & THE SEVEN VILLAGES */
export const OgumeVillageMap: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const { villages } = useHeritageData();
  const [activeSlug, setActiveSlug] = useState<string>(villages[0]?.slug || 'ogbe-ogume');
  const activeVillage = villages.find((v) => v.slug === activeSlug) || villages[0];

  return (
    <div className="rounded-2xl md:rounded-3xl overflow-hidden bg-[#121210]/60 backdrop-blur-md text-[#FBF9F5] border border-white/15 grid grid-cols-1 lg:grid-cols-12">
      {/* Interactive SVG Geographic Canvas */}
      <div className="lg:col-span-7 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-white/10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Ndokwa West Spatial Map · Postal 322103</span>
            </p>
            <h3 className="text-2xl font-serif font-medium tracking-[-0.005em] mt-1">
              The Seven Quarters of Ogume
            </h3>
          </div>
          <p className="font-mono text-xs text-[#FBF9F5]/75 tabular-nums">
            5.7555° N · 6.3306° E
          </p>
        </div>

        <div className="relative w-full aspect-[4/3] rounded-xl bg-[#181B18]/80 border border-white/15 overflow-hidden">
          <svg
            viewBox="0 0 100 100"
            className="w-full h-full"
            role="img"
            aria-label="Interactive Spatial Map of Ogume and its Seven Villages"
          >
            {/* Subtle Coordinate Grid */}
            <defs>
              <pattern id="gridMap" width="10" height="10" patternUnits="userSpaceOnUse">
                <path
                  d="M 10 0 L 0 0 0 10"
                  fill="none"
                  stroke="rgba(197, 155, 79, 0.08)"
                  strokeWidth="0.3"
                />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#gridMap)" />

            {/* Regional Waterway & Road Corridors */}
            <path
              d="M 4 22 C 26 26, 40 44, 54 50 C 70 57, 84 72, 96 86"
              fill="none"
              stroke="#1E4D36"
              strokeWidth="2.2"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M 14 78 C 32 64, 48 44, 72 24"
              fill="none"
              stroke="rgba(197, 155, 79, 0.25)"
              strokeWidth="0.8"
              strokeDasharray="1.8 1.5"
            />
            <path
              d="M 28 28 L 48 42 L 69 31 M 22 58 L 48 42 L 52 66 L 78 56 M 52 66 L 40 82"
              fill="none"
              stroke="rgba(251, 249, 245, 0.16)"
              strokeWidth="0.5"
            />

            {/* Village Nodes */}
            {villages.map((v) => {
              const selected = v.slug === activeVillage.slug;
              return (
                <g
                  key={v.id}
                  className="cursor-pointer"
                  onClick={() => setActiveSlug(v.slug)}
                >
                  {selected && (
                    <circle
                      cx={v.coordinates.mapX}
                      cy={v.coordinates.mapY}
                      r="5.5"
                      fill="none"
                      stroke="#C59B4F"
                      strokeWidth="0.5"
                      opacity="0.7"
                    />
                  )}
                  <circle
                    cx={v.coordinates.mapX}
                    cy={v.coordinates.mapY}
                    r={selected ? 2.6 : 1.9}
                    fill={selected ? '#C59B4F' : '#FBF9F5'}
                    stroke="#121210"
                    strokeWidth="0.6"
                  />
                  <text
                    x={v.coordinates.mapX}
                    y={v.coordinates.mapY - 4}
                    textAnchor="middle"
                    fill={selected ? '#C59B4F' : 'rgba(251,249,245,0.85)'}
                    fontSize="3.1"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontWeight={selected ? '700' : '500'}
                  >
                    {v.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="text-[11px] text-[#FBF9F5]/65 mt-3">
          Spatial Sector Reference: Ogume Center (5.7555° N, 6.3306° E; Sector Range ~5.741°–5.764° N,
          6.318°–6.346° E). Individual quarter boundaries await community surveyor pinning in the Admin CMS.
        </p>
      </div>

      {/* Selected Village Dossier Panel */}
      <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between bg-[#121210]/35">
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-white/10">
            <span className="font-mono text-xs text-[#C59B4F] tabular-nums">
              Quarter 0{activeVillage.quarterOrder} / 07
            </span>
            <span className="font-mono text-xs text-[#FBF9F5]/70 tabular-nums inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#C59B4F]" />
              {activeVillage.coordinates.lat.toFixed(3)}°N, {activeVillage.coordinates.lng.toFixed(3)}°E
            </span>
          </div>

          <h4 className="text-3xl font-serif font-medium tracking-[-0.005em] text-[#FBF9F5]">
            {activeVillage.name}
          </h4>
          <p className="text-sm text-[#FBF9F5]/85 leading-[1.7]">{activeVillage.summary}</p>

          <dl className="space-y-3 pt-2 text-xs border-t border-white/10">
            <div>
              <dt className="museum-kicker text-[#C59B4F] mb-1">
                Traditional Institutions
              </dt>
              <dd className="text-[#FBF9F5]/80 leading-relaxed">
                {activeVillage.traditionalInstitutions}
              </dd>
            </div>
            <div>
              <dt className="museum-kicker text-[#C59B4F] mb-1">
                Notable Landmarks
              </dt>
              <dd className="text-[#FBF9F5]/80 leading-relaxed">{activeVillage.landmarks}</dd>
            </div>
            <div>
              <dt className="museum-kicker text-[#C59B4F] mb-1">
                Verification Status
              </dt>
              <dd className="text-[#FBF9F5]/80">
                {activeVillage.verificationStatus.replace(/_/g, ' ')}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate(`/villages/${activeVillage.slug}`)}
            className="px-5 py-2.5 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold hover:bg-[#d8af63] transition-colors inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Open {activeVillage.name} Dossier</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/villages')}
            className="text-xs text-[#FBF9F5]/80 hover:text-white underline cursor-pointer"
          >
            View All 7 Quarters
          </button>
        </div>
      </div>
    </div>
  );
};

/* 3. CULTURAL & FESTIVAL CALENDAR */
export const CulturalCalendar: React.FC<{ onNavigate: (path: string) => void }> = ({
  onNavigate,
}) => {
  const { festivals } = useHeritageData();
  const [seasonFilter, setSeasonFilter] = useState<'all' | 'harvest' | 'music' | 'civic'>('all');

  const filtered = festivals.filter((f) => {
    if (seasonFilter === 'all') return true;
    const t = f.festivalType.toLowerCase();
    if (seasonFilter === 'harvest') return t.includes('harvest') || t.includes('civic');
    if (seasonFilter === 'music') return t.includes('music');
    return t.includes('archive') || t.includes('forum') || t.includes('diaspora');
  });

  return (
    <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/10">
        <div>
          <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>Annual Cultural Calendar</span>
          </p>
          <h3 className="text-2xl md:text-3xl font-serif font-medium mt-1 text-[#121210]">
            Festivals, Rites & Community Assemblies
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-[#FBF9F5]/46 p-1 rounded-xl border border-white/40">
          {(
            [
              ['all', 'All Events'],
              ['harvest', 'Festivals'],
              ['music', 'Music & Dance'],
              ['civic', 'Civic Forums'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSeasonFilter(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                seasonFilter === id
                  ? 'bg-[#121210] text-[#FBF9F5]'
                  : 'text-[#121210]/80 hover:text-[#121210]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-black/10">
        {filtered.map((ev) => (
          <div key={ev.id} className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            <div className="md:col-span-3">
              <p className="font-mono text-xs text-[#5B3212] tabular-nums">{ev.dateLabel}</p>
              <p className="text-xs text-[#121210]/70 mt-1">{ev.village}</p>
            </div>
            <div className="md:col-span-6 space-y-2">
              <h4 className="font-serif text-xl font-semibold text-[#121210]">{ev.title}</h4>
              <p className="text-sm text-[#121210]/88 leading-relaxed">{ev.description}</p>
              {ev.isSacredRestricted && (
                <p className="text-xs text-[#5B3212] inline-flex items-center gap-1.5 pt-1">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Sacred protocol respected — public summary only; consult elders for exact lunar dates.</span>
                </p>
              )}
            </div>
            <div className="md:col-span-3 md:text-right">
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    ev.title.toLowerCase().includes('nduku')
                      ? '/nduku-festival'
                      : ev.title.toLowerCase().includes('ikenge')
                        ? '/ikenge-festival'
                        : '/ukele-music',
                  )
                }
                className="text-xs font-semibold text-[#153827] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Explore Tradition</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* 4. HISTORICAL PHOTO COMPARISON FEATURE */
export const PhotoComparisonSlider: React.FC = () => {
  const [position, setPosition] = useState(50);

  return (
    <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Comparative Visual Archive</span>
          </p>
          <h3 className="text-2xl md:text-3xl font-serif font-medium mt-1 text-[#121210]">
            Then & Now: Archival Ledger vs Living Landscape Study
          </h3>
        </div>
        <span className="font-mono text-xs text-[#121210]/80 tabular-nums">
          Comparison Split: {position}%
        </span>
      </div>

      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-black/15 bg-[#121210] select-none">
        <img
          src={GENERATED_ASSETS.heroLandscape}
          alt="Contemporary Golden-Hour Landscape Study of Ogume Riverine Corridor"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={GENERATED_ASSETS.palaceCourtyard}
            alt="Traditional Ancestral Courtyard Study"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale contrast-125 sepia-[.25]"
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-[#C59B4F]"
          style={{ left: `${position}%` }}
        />
        <div className="absolute bottom-3 left-3 rounded-md bg-[#121210]/80 text-[#FBF9F5] px-3 py-1 text-[11px] font-mono">
          Plate A · Ancestral Courtyard Study (Sepia Reference)
        </div>
        <div className="absolute bottom-3 right-3 rounded-md bg-[#121210]/80 text-[#FBF9F5] px-3 py-1 text-[11px] font-mono">
          Plate B · Living Riverine Landscape
        </div>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <label htmlFor="comparison-range" className="text-xs font-medium text-[#121210]/85">
          Slide to compare:
        </label>
        <input
          id="comparison-range"
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="flex-1 accent-[#5B3212] cursor-pointer"
        />
      </div>
      <p className="text-xs text-[#121210]/75 mt-2">
        Note: Museum curators can replace Plate A with verified 1940s–1970s Ogume archival
        photographs once family clearance is recorded.
      </p>
    </div>
  );
};

/* 5. UKWUANI LANGUAGE & EXPRESSIONS TRAINER */
export const UkwuaniPhraseTrainer: React.FC = () => {
  const [category, setCategory] = useState<'All' | 'Greetings' | 'Proverbs' | 'Kinship' | 'Ceremonial' | 'Everyday'>('All');
  const [spokenId, setSpokenId] = useState<string | null>(null);

  const visible =
    category === 'All'
      ? UKWUANI_PHRASES
      : UKWUANI_PHRASES.filter((p) => p.category === category);

  const handleListen = (id: string, text: string) => {
    setSpokenId(id);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.85;
      utter.onend = () => setSpokenId(null);
      window.speechSynthesis.speak(utter);
    } else {
      setTimeout(() => setSpokenId(null), 1200);
    }
  };

  return (
    <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/10">
        <div>
          <p className="museum-kicker text-[#5B3212]">
            Living Language Conservatory
          </p>
          <h3 className="text-2xl md:text-3xl font-serif font-medium mt-1 text-[#121210]">
            Ukwuani Expressions & Phonetic Guide
          </h3>
        </div>
        <div className="flex flex-wrap gap-1 bg-[#FBF9F5]/46 p-1 rounded-xl border border-white/40">
          {(['All', 'Greetings', 'Ceremonial', 'Proverbs', 'Kinship', 'Everyday'] as const).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-[#121210] text-[#FBF9F5]'
                    : 'text-[#121210]/80 hover:text-[#121210]'
                }`}
              >
                {cat}
              </button>
            ),
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
        {visible.map((phrase) => (
          <div
            key={phrase.id}
            className="rounded-xl border border-white/40 bg-[#FBF9F5]/44 p-5 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#5B3212]">
                    <span className="museum-kicker mr-2">{phrase.category}</span>
                    <span className="font-mono text-[11px]">/{phrase.phonetic}/</span>
                  </p>
                  <h4 className="font-serif text-2xl font-medium text-[#121210] mt-1">
                    {phrase.ukwuani}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => handleListen(phrase.id, phrase.phonetic)}
                  aria-label={`Listen to phonetic guide for ${phrase.ukwuani}`}
                  className={`p-2.5 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                    spokenId === phrase.id
                      ? 'bg-[#153827] text-[#FBF9F5] border-[#153827]'
                      : 'border-black/15 text-[#121210] hover:border-[#121210]'
                  }`}
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm font-medium text-[#121210] mt-2">{phrase.english}</p>
              <p className="text-xs text-[#121210]/80 leading-relaxed mt-2">
                {phrase.culturalContext}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
