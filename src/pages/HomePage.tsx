import React from 'react';
import { ArrowDown, ArrowRight, Film, Landmark, Music, ScrollText, Users } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CulturalCalendar,
  InteractiveTimeline,
  OgumeVillageMap,
  PhotoComparisonSlider,
} from '../components/InteractiveWidgets';
import { MuseumImage } from '../components/MuseumImage';
import { useHeritageData } from '../context/HeritageDataContext';
import { GENERATED_ASSETS, TRADITIONAL_DISHES } from '../data/ogumeData';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { siteConfig, villages, articles, exhibits, documentaries } = useHeritageData();

  const scrollToStory = () => {
    const el = document.getElementById('story-of-ogume');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const featuredNews = articles.filter((a) => a.status === 'published').slice(0, 3);
  const featuredExhibits = exhibits.filter((e) => !e.isPlaceholder).slice(0, 4);

  return (
    <div className="bg-transparent text-[#171614]">
      {/* 1. CINEMATIC FULL-SCREEN OPENING HERO */}
      <section className="relative min-h-[92vh] w-full flex items-end bg-transparent text-[#FBF9F5] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#121210]/80 via-[#121210]/25 to-[#121210]/35 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 md:px-10 pt-32 pb-16 md:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="museum-kicker text-[#C59B4F] tracking-[0.26em]">
              Ndokwa West LGA · Delta State, Nigeria
            </p>
            <h1 className="museum-hero-title text-[#FBF9F5]">
              {siteConfig.heroTitle}
            </h1>
            <p className="font-serif text-xl sm:text-2xl md:text-[30px] italic font-normal text-[#C59B4F] tracking-[0.06em] leading-snug">
              {siteConfig.heroTagline}
            </p>
            <p className="text-[16px] md:text-[17px] text-[#FBF9F5]/88 leading-[1.7] max-w-xl">
              {siteConfig.heroSubtitle}
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={scrollToStory}
                className="px-7 py-3.5 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#d8af63] transition-colors inline-flex items-center gap-3 cursor-pointer"
              >
                <span>Explore Ogume</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/archives')}
                className="px-6 py-3.5 rounded-lg border border-white/25 text-[#FBF9F5] text-xs font-medium uppercase tracking-[0.16em] hover:border-[#C59B4F] hover:text-[#C59B4F] transition-colors cursor-pointer"
              >
                Enter Digital Museum
              </button>
            </div>
          </motion.div>

          {/* Operational Cultural Ribbon */}
          <div className="mt-12 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FBF9F5]/80">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>Seven Quarters Confederation</span>
              <span aria-hidden="true">·</span>
              <span>Ukwuani Linguistic Heritage</span>
              <span aria-hidden="true">·</span>
              <span>Nduku & Ikenge Festivals</span>
              <span aria-hidden="true">·</span>
              <span>Egu Ukele Traditions</span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/memory-project')}
              className="text-[#C59B4F] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Contribute to the Digital Memory Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Subtle Institutional Announcement Strip */}
      {siteConfig.announcementBanner && (
        <div className="bg-[#153827]/78 backdrop-blur-md text-[#FBF9F5] border-y border-white/15">
          <div className="max-w-[1320px] mx-auto px-5 md:px-10 py-3 flex flex-wrap items-center justify-between gap-4 text-xs">
            <p className="text-[#FBF9F5]/95">{siteConfig.announcementBanner}</p>
            <button
              type="button"
              onClick={() => onNavigate('/memory-project')}
              className="text-[#C59B4F] font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Submit Record →
            </button>
          </div>
        </div>
      )}

      {/* 2. THE STORY OF OGUME & ANCESTRAL ORIGINS */}
      <section id="story-of-ogume" className="py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-12">
          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="museum-kicker text-[#5B3212]">
                  Chapter 01 · Story & Ancestral Origins
                </p>
                <h2 className="museum-section-title text-[#121210] mt-3">
                  Rooted in the Western Niger Delta, Sustained by Memory
                </h2>
              </div>

              <div className="space-y-5 text-[16px] text-[#121210]/90 leading-[1.82] max-w-prose">
                <p className="editorial-dropcap">
                  Ogume (“Ogume Idu”) is an ancient Ukwuani-speaking community in Ndokwa West Local
                  Government Area, Delta State, Nigeria. Bound together across seven historic
                  quarters—Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime—its
                  civic order balances the Okpala-Uku, Onotu-Uku, councils of elders, and age grades.
                </p>
                <p>
                  This living digital institution separates documented regional history and geographic
                  records from respectfully curated oral traditions. Every entry invites elders and
                  community historians to refine and verify the record for future generations.
                </p>
              </div>

              <div className="pt-4 border-t border-black/10 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/history')}
                  className="px-6 py-3 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#153827] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>History of Ogume</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/origins')}
                  className="text-sm font-semibold text-[#5B3212] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Ancestral Origins & Lineages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <MuseumImage
                src={GENERATED_ASSETS.palaceCourtyard}
                alt="Traditional ancestral council courtyard shaded by kola nut trees"
                figureNumber="FIG. 01"
                caption="Architectural study of a traditional council courtyard (Ogwa), where elder deliberation and kola nut hospitality anchor civic harmony."
                className="h-full"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[360px]"
              />
            </div>
          </div>

          <InteractiveTimeline onNavigate={onNavigate} />
        </div>
      </section>

      {/* 3. OUR SEVEN VILLAGES */}
      <section className="py-16 md:py-24 bg-[#121210]/58 backdrop-blur-sm text-[#FBF9F5] border-y border-white/15">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-14">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="museum-kicker text-[#C59B4F]">
                Chapter 02 · Confederation of Seven Quarters
              </p>
              <h2 className="museum-section-title tracking-[-0.005em] mt-3">
                The Seven Villages of Ogume
              </h2>
              <p className="text-sm md:text-base text-[#FBF9F5]/82 mt-3 leading-[1.7] max-w-prose">
                Explore the distinct lineages, traditional institutions, landmarks, and resident
                stories of Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/villages')}
              className="px-5 py-2.5 rounded-lg border border-[#C59B4F] text-[#C59B4F] text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#C59B4F] hover:text-[#121210] transition-colors cursor-pointer"
            >
              All 7 Village Profiles
            </button>
          </div>

          <OgumeVillageMap onNavigate={onNavigate} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {villages.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onNavigate(`/villages/${v.slug}`)}
                className="text-left p-5 rounded-2xl bg-[#1C1B18]/68 backdrop-blur-md border border-white/15 hover:border-[#C59B4F] transition-colors flex flex-col justify-between gap-4 cursor-pointer"
              >
                <div>
                  <p className="font-mono text-[11px] text-[#C59B4F] tabular-nums tracking-[0.06em]">
                    Quarter 0{v.quarterOrder}
                  </p>
                  <h3 className="font-serif text-2xl font-medium tracking-[-0.005em] text-[#FBF9F5] mt-1">
                    {v.name}
                  </h3>
                  <p className="text-xs text-[#FBF9F5]/75 mt-2 leading-relaxed line-clamp-3">
                    {v.summary}
                  </p>
                </div>
                <span className="text-xs text-[#C59B4F] inline-flex items-center gap-1">
                  <span>Open Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CULTURAL TRADITIONS, FESTIVALS & CALENDAR */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-12">
          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <MuseumImage
                src={GENERATED_ASSETS.ndukuRegalia}
                alt="Traditional handwoven ceremonial white cloth, coral beads, and cast-bronze staff of office"
                figureNumber="FIG. 02"
                caption="Curatorial study of ceremonial regalia: woven white cloth, coral bead strands, and cast-bronze insignia."
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="museum-kicker text-[#5B3212]">
                Chapter 03 · Festivals & Living Custom
              </p>
              <h2 className="museum-section-title text-[#121210]">
                Ikenge, Nduku Ogume, and Gatherings at Olile
              </h2>
              <p className="text-[16px] text-[#121210]/90 leading-[1.78] max-w-prose">
                Seasonal observances unite Ogume across generations—from mid-year Ikenge warrior and
                ancestral celebrations (June–September cycle) to the grand November Nduku Ogume
                homecoming at Olile central square.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('/nduku-festival')}
                  className="text-left p-5 rounded-xl bg-[#FBF9F5]/44 border border-white/40 hover:border-[#5B3212] transition-colors cursor-pointer"
                >
                  <p className="museum-kicker text-[#5B3212]">
                    November Homecoming
                  </p>
                  <h3 className="font-serif text-2xl font-medium mt-1 text-[#121210]">Nduku Festival</h3>
                  <p className="text-xs text-[#121210]/80 mt-2">
                    Age-grade parades at Olile, harvest gratitude, and diaspora reunion →
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/ikenge-festival')}
                  className="text-left p-5 rounded-xl bg-[#FBF9F5]/44 border border-white/40 hover:border-[#5B3212] transition-colors cursor-pointer"
                >
                  <p className="museum-kicker text-[#5B3212]">
                    Mid-Year Cycle · Civic Renewal
                  </p>
                  <h3 className="font-serif text-2xl font-medium mt-1 text-[#121210]">Ikenge Festival</h3>
                  <p className="text-xs text-[#121210]/80 mt-2">
                    Seven-quarter solidarity, ancestral thanksgiving, and cultural pride →
                  </p>
                </button>
              </div>
            </div>
          </div>

          <CulturalCalendar onNavigate={onNavigate} />
        </div>
      </section>

      {/* 5. TRADITIONAL MUSIC, DANCE, CUISINE & PEOPLE */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-12">
          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
              <div>
                <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
                  <Music className="w-3.5 h-3.5" />
                  <span>Chapter 04 · Ukele Music & Egu Ukele</span>
                </p>
                <h2 className="museum-section-title mt-3 text-[#121210]">
                  Heroic Percussion, Oral Poetry, and Masquerade Art
                </h2>
                <p className="text-[16px] text-[#121210]/90 leading-[1.78] mt-4 max-w-prose">
                  Native to Ogume, Egu Ukele began as an energetic war-dance and heroic rhythm that
                  galvanized defenders—and today drives Ikenge and Nduku festivities with slit wooden
                  gongs, drums, calabash rattles, and proverb-laden chants.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/ukele-music')}
                  className="text-left p-5 rounded-xl border border-white/40 bg-[#FBF9F5]/44 hover:border-[#5B3212] transition-colors cursor-pointer"
                >
                  <h3 className="font-serif text-2xl font-medium text-[#121210]">Ukele Music & Egu Ukele</h3>
                  <p className="text-xs text-[#121210]/80 mt-1.5">
                    Martial origins, instrumentation, and listening archive →
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/dance-masquerades')}
                  className="text-left p-5 rounded-xl border border-white/40 bg-[#FBF9F5]/44 hover:border-[#5B3212] transition-colors cursor-pointer"
                >
                  <h3 className="font-serif text-2xl font-medium text-[#121210]">Dance & Masquerades</h3>
                  <p className="text-xs text-[#121210]/80 mt-1.5">
                    Choreographic traditions and respectful ritual boundaries →
                  </p>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <MuseumImage
                src={GENERATED_ASSETS.ukeleInstruments}
                alt="Traditional carved slit wooden gong, Nigerian membrane drums, calabash shakers, and brass bells"
                figureNumber="FIG. 03"
                caption="Organological study of Ukwuani ceremonial percussion instruments."
                className="h-full"
                aspectClass="aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
              />
            </div>
          </div>

          {/* People, Leadership, Cuisine & Language Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 space-y-4">
              <MuseumImage
                src={GENERATED_ASSETS.ukwuaniCuisine}
                alt="Traditional Delta State palm-nut banga soup in clay pots with pounded yam"
                figureNumber="FIG. 04"
                caption="Ofe Akwu (Banga soup) & pounded yam — indigenous Ukwuani hospitality."
              />
              <h3 className="font-serif text-2xl md:text-[26px] font-medium text-[#121210]">Food & Indigenous Knowledge</h3>
              <p className="text-sm text-[#121210]/88 leading-relaxed">
                From {TRADITIONAL_DISHES[0].ukwuaniName}, Usi, and Ofe Nsalla to pounded yam and
                kola nut etiquette.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/cuisine')}
                className="text-xs font-semibold text-[#153827] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Explore Cuisine Directory</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-7 flex flex-col justify-between">
              <div className="space-y-4">
                <Users className="w-6 h-6 text-[#5B3212]" />
                <p className="museum-kicker text-[#5B3212]">
                  Society & Governance
                </p>
                <h3 className="font-serif text-3xl font-medium text-[#121210]">
                  People, Elders & Leadership
                </h3>
                <p className="text-sm text-[#121210]/88 leading-relaxed">
                  Discover how the Okpala-Uku, Onotu-Uku, elder councils, women’s guilds, age
                  grades, and diaspora leaders sustain Ogume’s civic institutions.
                </p>
              </div>
              <div className="pt-6 space-y-2 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => onNavigate('/leadership')}
                  className="w-full text-left text-xs font-semibold text-[#121210] hover:text-[#5B3212] flex items-center justify-between py-1 cursor-pointer"
                >
                  <span>Traditional Institutions & Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/people')}
                  className="w-full text-left text-xs font-semibold text-[#121210] hover:text-[#5B3212] flex items-center justify-between py-1 cursor-pointer"
                >
                  <span>Ogume People & Personalities</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/language')}
                  className="w-full text-left text-xs font-semibold text-[#121210] hover:text-[#5B3212] flex items-center justify-between py-1 cursor-pointer"
                >
                  <span>Ukwuani Language & Expressions</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl md:rounded-3xl border border-white/20 bg-[#153827]/72 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.2)] text-[#FBF9F5] p-7 flex flex-col justify-between">
              <div className="space-y-4">
                <ScrollText className="w-6 h-6 text-[#C59B4F]" />
                <p className="museum-kicker text-[#C59B4F]">
                  Community Preservation
                </p>
                <h3 className="font-serif text-3xl font-medium tracking-[-0.005em]">
                  The Ogume Digital Memory Project
                </h3>
                <p className="text-sm text-[#FBF9F5]/88 leading-relaxed">
                  Preserve old family photographs, elder interviews, traditional songs, and village
                  histories. Every submission is curated and historian-reviewed before publication.
                </p>
              </div>
              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('/memory-project')}
                  className="w-full py-3 px-4 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#d8af63] transition-colors cursor-pointer"
                >
                  Submit a Family Memory
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MUSEUM EXHIBITS, HISTORICAL GALLERY & DOCUMENTARY FILMS */}
      <section className="py-16 md:py-24 bg-[#121210]/58 backdrop-blur-sm text-[#FBF9F5] border-y border-white/15">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-16">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-white/15">
            <div>
              <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
                <Landmark className="w-3.5 h-3.5" />
                <span>Chapter 05 · Digital Museum & Cinema</span>
              </p>
              <h2 className="museum-section-title tracking-[-0.005em] mt-3">
                The Ogume Digital Heritage Museum
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/archives')}
                className="px-5 py-2.5 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#d8af63] transition-colors cursor-pointer"
              >
                Search Full Museum
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/gallery')}
                className="px-5 py-2.5 rounded-lg border border-white/25 text-[#FBF9F5] text-xs font-medium uppercase tracking-[0.15em] hover:border-[#C59B4F] transition-colors cursor-pointer"
              >
                Historical Gallery
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredExhibits.map((ex) => (
              <div
                key={ex.id}
                onClick={() => onNavigate('/archives')}
                className="rounded-2xl overflow-hidden bg-[#1C1B18]/68 backdrop-blur-md border border-white/15 hover:border-[#C59B4F] transition-colors cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-black">
                  <img
                    src={ex.imageUrl}
                    alt={ex.title}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="font-mono text-[11px] text-[#C59B4F] tabular-nums">
                      {ex.accessionNumber} · {ex.village}
                    </p>
                    <h3 className="font-serif text-xl font-medium tracking-[-0.005em] text-[#FBF9F5] mt-1.5 leading-snug">
                      {ex.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#FBF9F5]/70 pt-2">{ex.category}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Documentary Cinema Strip */}
          <div className="pt-10 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 space-y-4">
              <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
                <Film className="w-3.5 h-3.5" />
                <span>Documentary Cinema</span>
              </p>
              <h3 className="font-serif text-3xl font-medium tracking-[-0.005em]">
                Elder Testimonies & Festival Films
              </h3>
              <p className="text-sm text-[#FBF9F5]/82 leading-relaxed">
                Full-screen cultural screenings with bilingual subtitles, speaker attributions, and
                verified community video archives.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/documentaries')}
                className="px-5 py-2.5 rounded-lg border border-[#C59B4F] text-[#C59B4F] text-xs font-medium uppercase tracking-[0.15em] hover:bg-[#C59B4F] hover:text-[#121210] transition-colors cursor-pointer"
              >
                Open Screening Room
              </button>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {documentaries.slice(0, 3).map((doc) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => onNavigate('/documentaries')}
                  className="text-left rounded-2xl bg-[#1C1B18]/68 backdrop-blur-md border border-white/15 p-4 hover:border-[#C59B4F] transition-colors cursor-pointer"
                >
                  <div className="aspect-video rounded-lg overflow-hidden bg-black mb-3">
                    <img
                      src={doc.thumbnailUrl}
                      alt={doc.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover opacity-85"
                    />
                  </div>
                  <p className="museum-kicker text-[#C59B4F] tracking-[0.16em]">{doc.collectionName}</p>
                  <h4 className="font-serif text-lg font-medium tracking-[-0.005em] mt-1 text-[#FBF9F5] leading-snug">
                    {doc.title}
                  </h4>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PHOTO COMPARISON & LATEST COMMUNITY NEWS */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-14">
          <PhotoComparisonSlider />

          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-5 border-b border-black/10">
              <div>
                <p className="museum-kicker text-[#5B3212]">
                  Dispatches & Announcements
                </p>
                <h2 className="museum-section-title mt-1 text-[#121210]">
                  Latest Community News & Scholarship
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/news')}
                className="text-xs font-semibold text-[#153827] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>All News & Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredNews.map((art) => (
                <article
                  key={art.id}
                  className="rounded-xl border border-white/40 bg-[#FBF9F5]/44 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5B3212]">
                      {art.category} · <span className="tabular-nums">{art.publishedDate}</span>
                    </p>
                    <h3 className="font-serif text-2xl font-medium leading-snug text-[#121210]">{art.title}</h3>
                    <p className="text-sm text-[#121210]/88 leading-relaxed">{art.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/${art.pageTarget || 'news'}`)}
                    className="text-xs font-semibold text-[#153827] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Read Chapter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
