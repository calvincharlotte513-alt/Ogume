import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, ShieldAlert } from 'lucide-react';
import { OgumeVillageMap } from '../components/InteractiveWidgets';
import { MuseumImage } from '../components/MuseumImage';
import { useAuth } from '../context/AuthContext';
import { useHeritageData } from '../context/HeritageDataContext';

interface VillagesPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export const VillagesPage: React.FC<VillagesPageProps> = ({ slug, onNavigate }) => {
  const { villages, memorySubmissions, documentaries, exhibits } = useHeritageData();
  const { isEditorialStaff } = useAuth();

  if (slug) {
    const village = villages.find((v) => v.slug === slug);
    if (!village) {
      return (
        <div className="max-w-4xl mx-auto px-5 py-20">
          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-8 space-y-4 text-[#121210]">
            <h1 className="font-serif text-4xl font-semibold">Quarter Not Found</h1>
            <button
              type="button"
              onClick={() => onNavigate('/villages')}
              className="px-5 py-2.5 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs cursor-pointer"
            >
              Return to Seven Villages
            </button>
          </div>
        </div>
      );
    }

    const villageStories = memorySubmissions.filter(
      (m) =>
        m.approvalStatus === 'approved' &&
        m.locationVillage.toLowerCase().includes(village.name.toLowerCase()),
    );
    const villageExhibits = exhibits.filter((e) =>
      e.village.toLowerCase().includes(village.name.toLowerCase()),
    );
    const villageDocs = documentaries.filter((d) =>
      d.village.toLowerCase().includes(village.name.toLowerCase()),
    );

    return (
      <div className="bg-transparent text-[#121210] pb-20">
        {/* Hero Header */}
        <section className="bg-[#121210]/55 backdrop-blur-sm text-[#FBF9F5] py-16 md:py-24 border-b border-white/10">
          <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-6">
            <button
              type="button"
              onClick={() => onNavigate('/villages')}
              className="text-xs text-[#C59B4F] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Seven Villages of Ogume</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="museum-kicker text-[#C59B4F] tabular-nums">
                  Quarter 0{village.quarterOrder} of 07 · {village.coordinates.lat.toFixed(4)}°N,{' '}
                  {village.coordinates.lng.toFixed(4)}°E · Postal 322103
                </p>
                <h1 className="museum-page-title tracking-[-0.005em]">{village.name}</h1>
                <p className="text-base md:text-lg text-[#FBF9F5]/85 leading-[1.7] max-w-2xl">
                  {village.summary}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#C59B4F]">
                    {village.verificationStatus === 'verified_community_record' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <ShieldAlert className="w-4 h-4" />
                    )}
                    <span>
                      Record Status: {village.verificationStatus.replace(/_/g, ' ')}
                    </span>
                  </span>
                  {isEditorialStaff && (
                    <button
                      type="button"
                      onClick={() => onNavigate('/admin')}
                      className="px-3.5 py-1.5 rounded-lg bg-[#C59B4F] text-[#121210] font-semibold cursor-pointer"
                    >
                      Edit & Verify in Admin CMS
                    </button>
                  )}
                </div>
              </div>
              <div className="lg:col-span-5">
                <MuseumImage
                  src={village.imageUrl}
                  alt={`${village.name} visual study`}
                  figureNumber={`VILLAGE 0${village.quarterOrder}`}
                  caption={`Visual representation for ${village.name} quarter, Ogume.`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Village Dossier */}
        <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-10 md:pt-14">
          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-8 space-y-10">
            <div className="space-y-3 pb-8 border-b border-black/10">
              <p className="museum-kicker text-[#5B3212]">
                01. Historical Background
              </p>
              <p className="text-[16px] leading-[1.82] text-[#121210]/88 editorial-dropcap max-w-prose">
                {village.historicalBackground}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-black/10">
              <div className="space-y-2">
                <p className="museum-kicker text-[#5B3212]">
                  02. Ancestral & Family Lineages
                </p>
                <p className="text-sm leading-[1.7] text-[#121210]/86">{village.lineageInfo}</p>
              </div>
              <div className="space-y-2">
                <p className="museum-kicker text-[#5B3212]">
                  03. Traditional Institutions
                </p>
                <p className="text-sm leading-[1.7] text-[#121210]/86">
                  {village.traditionalInstitutions}
                </p>
              </div>
              <div className="space-y-2">
                <p className="museum-kicker text-[#5B3212]">
                  04. Cultural Practices
                </p>
                <p className="text-sm leading-[1.7] text-[#121210]/86">
                  {village.culturalPractices}
                </p>
              </div>
              <div className="space-y-2">
                <p className="museum-kicker text-[#5B3212]">
                  05. Notable Landmarks
                </p>
                <p className="text-sm leading-[1.7] text-[#121210]/86">{village.landmarks}</p>
              </div>
            </div>

            <div className="space-y-3 pb-8 border-b border-black/10">
              <p className="museum-kicker text-[#5B3212]">
                06. Historical Personalities & Custodians
              </p>
              <p className="text-sm leading-[1.7] text-[#121210]/86 max-w-prose">
                {village.notablePersonalities}
              </p>
            </div>

            {/* Resident Contributed Stories */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="museum-kicker text-[#5B3212]">
                    07. Stories Contributed by Residents
                  </p>
                  <h2 className="font-serif text-3xl font-medium mt-1">
                    {village.name} Community Memory Archive
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/memory-project')}
                  className="px-4 py-2 rounded-lg bg-[#153827] text-[#FBF9F5] text-xs font-medium hover:bg-[#121210] transition-colors cursor-pointer"
                >
                  Contribute a {village.name} Story
                </button>
              </div>

              {villageStories.length === 0 ? (
                <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 text-sm text-[#121210]/85">
                  No resident stories have been approved for {village.name} yet. Elders, families,
                  and residents are warmly invited to submit verified photographs or accounts via the
                  Ogume Digital Memory Project.
                </div>
              ) : (
                <div className="space-y-4">
                  {villageStories.map((story) => (
                    <div
                      key={story.id}
                      className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 space-y-2"
                    >
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B3212]">
                        {story.submissionType.replace(/_/g, ' ')} · {story.contributorName} ·{' '}
                        <span className="tabular-nums">{story.dateCaptured}</span>
                      </p>
                      <h3 className="font-serif text-2xl font-medium">{story.title}</h3>
                      <p className="text-sm text-[#121210]/86 leading-[1.7]">
                        {story.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar: Citations, Exhibits & Videos */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 space-y-3">
              <p className="museum-kicker text-[#5B3212]">
                Sources & Citations
              </p>
              <p className="text-xs text-[#121210]/85 leading-relaxed">{village.sourceCitations}</p>
              <p className="text-[11px] text-[#121210]/72 pt-2 border-t border-black/10">
                Recognized elders and community historians may submit corrections through the
                Memory Project or Contact desk.
              </p>
            </div>

            <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 space-y-4">
              <p className="museum-kicker text-[#5B3212]">
                Related Museum Exhibits ({villageExhibits.length})
              </p>
              {villageExhibits.map((ex) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onNavigate('/archives')}
                  className="w-full text-left pb-3 border-b border-black/10 last:border-b-0 last:pb-0 hover:text-[#5B3212] cursor-pointer"
                >
                  <p className="font-mono text-[10px] text-[#5B3212] tabular-nums">{ex.accessionNumber}</p>
                  <p className="font-serif text-lg font-medium leading-snug">{ex.title}</p>
                </button>
              ))}
            </div>

            {villageDocs.length > 0 && (
              <div className="rounded-xl border border-white/15 bg-[#121210]/68 backdrop-blur-md text-[#FBF9F5] p-6 space-y-3">
                <p className="museum-kicker text-[#C59B4F]">
                  Documentary Slots
                </p>
                {villageDocs.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onNavigate('/documentaries')}
                    className="w-full text-left hover:text-[#C59B4F] cursor-pointer"
                  >
                    <p className="font-serif text-lg font-medium tracking-[-0.005em]">{d.title}</p>
                    <p className="text-xs text-[#FBF9F5]/72 mt-0.5">{d.collectionName}</p>
                  </button>
                ))}
              </div>
            )}
          </aside>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-transparent text-[#121210] pb-24">
      <section className="bg-[#121210]/55 backdrop-blur-sm text-[#FBF9F5] py-16 md:py-24 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-5">
          <p className="museum-kicker text-[#C59B4F]">
            Confederation of Quarters · Ndokwa West LGA · 5.7555° N, 6.3306° E · Postal 322103
          </p>
          <h1 className="museum-page-title tracking-[-0.005em]">
            The Seven Villages of Ogume
          </h1>
          <p className="text-base md:text-lg text-[#FBF9F5]/85 max-w-2xl leading-[1.7]">
            Ogume stands united across seven traditional quarters. Select any village on the
            interactive map or directory below to inspect its historical record, institutions,
            landmarks, and resident testimonies.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-12 space-y-12">
        <OgumeVillageMap onNavigate={onNavigate} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {villages.map((v) => (
            <div
              key={v.id}
              className="rounded-2xl overflow-hidden border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] flex flex-col justify-between"
            >
              <div>
                <div className="p-4 pb-0">
                  <MuseumImage
                    src={v.imageUrl}
                    alt={v.name}
                    aspectClass="aspect-[16/10]"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#5B3212]">
                    <span className="museum-kicker">Quarter 0{v.quarterOrder}</span>
                    <span className="font-mono text-[11px] inline-flex items-center gap-1 tabular-nums">
                      <MapPin className="w-3 h-3" />
                      {v.coordinates.lat.toFixed(3)}°N, {v.coordinates.lng.toFixed(3)}°E
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl font-medium">{v.name}</h2>
                  <p className="text-sm text-[#121210]/86 leading-relaxed">{v.summary}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-black/10 flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-wide text-[#121210]/68">
                  {v.verificationStatus.replace(/_/g, ' ')}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate(`/villages/${v.slug}`)}
                  className="text-xs font-semibold text-[#153827] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Explore Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
