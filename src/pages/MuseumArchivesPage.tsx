import React, { useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  ExternalLink,
  FileText,
  Landmark,
  Search,
  X,
} from 'lucide-react';
import { PhotoComparisonSlider } from '../components/InteractiveWidgets';
import { MuseumImage } from '../components/MuseumImage';
import { useHeritageData } from '../context/HeritageDataContext';
import { MuseumExhibit } from '../types/heritage';

interface MuseumArchivesPageProps {
  mode: 'archives' | 'gallery';
  onNavigate: (path: string) => void;
}

const EXHIBIT_CATEGORIES = [
  'All',
  'Historical Photographs',
  'Traditional Regalia',
  'Historical Documents',
  'Ancestral Stories',
  'Musical Instruments',
  'Festival Recordings',
  'Masquerade Heritage',
  'Family Histories',
  'Community Landmarks',
  'Historical Maps',
  'Elder Oral Interviews',
] as const;

export const MuseumArchivesPage: React.FC<MuseumArchivesPageProps> = ({ mode, onNavigate }) => {
  const { exhibits } = useHeritageData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [villageFilter, setVillageFilter] = useState<string>('All');
  const [viewTab, setViewTab] = useState<'exhibits' | 'inventory'>('exhibits');
  const [selectedExhibit, setSelectedExhibit] = useState<MuseumExhibit | null>(null);

  const published = exhibits.filter((e) => e.status === 'published');

  const filtered = published.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.accessionNumber.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.village.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === 'All' || item.category === category;
    const matchesVillage =
      villageFilter === 'All' || item.village.toLowerCase().includes(villageFilter.toLowerCase());
    if (mode === 'gallery' && category === 'All') {
      return matchesSearch && matchesVillage;
    }
    return matchesSearch && matchesCat && matchesVillage;
  });

  const relatedExhibits = selectedExhibit
    ? published.filter(
        (e) =>
          e.id !== selectedExhibit.id &&
          (selectedExhibit.relatedExhibitIds?.includes(e.id) ||
            e.village === selectedExhibit.village ||
            e.category === selectedExhibit.category),
      ).slice(0, 3)
    : [];

  return (
    <div className="bg-transparent text-[#121210] pb-24">
      {/* Header */}
      <section className="bg-[#121210]/55 backdrop-blur-sm text-[#FBF9F5] py-16 md:py-24 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-5">
          <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
            <Landmark className="w-3.5 h-3.5" />
            <span>
              {mode === 'gallery'
                ? 'Visual Wing · Plates & Comparative Studies'
                : 'Ogume Digital Heritage Museum'}
            </span>
          </p>
          <h1 className="museum-page-title tracking-[-0.005em]">
            {mode === 'gallery'
              ? 'Historical Gallery & Visual Studies'
              : 'Heritage & Digital Archives'}
          </h1>
          <p className="text-base md:text-lg text-[#FBF9F5]/85 max-w-3xl leading-[1.7]">
            {mode === 'gallery'
              ? 'Inspect curated visual plates, compare archival and contemporary landscapes, and review reserved community photographic slots.'
              : 'Search curated museum exhibits, regalia, instruments, historical documents, and the International Media Inventory with verified rights & permission status.'}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setViewTab('exhibits')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                viewTab === 'exhibits'
                  ? 'bg-[#C59B4F] text-[#121210]'
                  : 'border border-white/25 text-[#FBF9F5] hover:border-[#C59B4F]'
              }`}
            >
              Museum Exhibits ({published.length})
            </button>
            <button
              type="button"
              onClick={() => setViewTab('inventory')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                viewTab === 'inventory'
                  ? 'bg-[#C59B4F] text-[#121210]'
                  : 'border border-white/25 text-[#FBF9F5] hover:border-[#C59B4F]'
              }`}
            >
              International Media & Rights Inventory
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/memory-project')}
              className="px-4 py-2 rounded-lg border border-white/25 text-xs text-[#FBF9F5]/90 hover:border-[#C59B4F] cursor-pointer"
            >
              Submit Archival Item →
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-12 space-y-12">
        {mode === 'gallery' && <PhotoComparisonSlider />}

        {/* Search & Filter Toolbar */}
        <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-5 md:p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#121210]/55" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search accession ID, title, village, or artifact..."
                aria-label="Search museum archives"
                className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg bg-[#FBF9F5]/82 border border-black/15"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by exhibit category"
                className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#FBF9F5]/82 border border-black/15"
              >
                {EXHIBIT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Museum Categories' : c}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={villageFilter}
                onChange={(e) => setVillageFilter(e.target.value)}
                aria-label="Filter by village"
                className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#FBF9F5]/82 border border-black/15"
              >
                <option value="All">All Seven Villages</option>
                <option value="Ogbe-Ogume">Ogbe-Ogume</option>
                <option value="Ogbagu">Ogbagu</option>
                <option value="Ogbe-Ole">Ogbe-Ole</option>
                <option value="Utue">Utue</option>
                <option value="Igbe">Igbe</option>
                <option value="Obodo-Ugwa">Obodo-Ugwa</option>
                <option value="Umuchime">Umuchime</option>
              </select>
            </div>
          </div>
        </div>

        {viewTab === 'exhibits' ? (
          filtered.length === 0 ? (
            <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-10 text-center space-y-3">
              <Archive className="w-6 h-6 text-[#5B3212] mx-auto" />
              <p className="font-serif text-2xl font-medium">No matching exhibits found</p>
              <p className="text-sm text-[#121210]/80">
                Try clearing your search filters or contribute a new record via the Digital Memory
                Project.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((ex) => (
                <article
                  key={ex.id}
                  className="rounded-2xl overflow-hidden border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] flex flex-col justify-between"
                >
                  <div>
                    <div
                      onClick={() => setSelectedExhibit(ex)}
                      className="cursor-pointer p-4 pb-0"
                    >
                      <MuseumImage
                        src={ex.imageUrl}
                        alt={ex.title}
                        isPlaceholder={ex.isPlaceholder}
                        placeholderLabel={ex.source || 'Flagged for Administrator Replacement'}
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <p className="font-mono text-[11px] text-[#5B3212] tabular-nums">
                        {ex.accessionNumber} <span className="font-sans text-[#121210]/72">· {ex.village}</span>
                      </p>
                      <h2 className="font-serif text-2xl font-medium leading-snug">
                        {ex.title}
                      </h2>
                      <p className="text-xs text-[#121210]/72">
                        {ex.category} · {ex.period}
                      </p>
                      <p className="text-sm text-[#121210]/86 leading-relaxed line-clamp-3">
                        {ex.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3 border-t border-black/10 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[#121210]/75">
                      {ex.verificationStatus === 'verified' ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#153827]" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 text-[#5B3212]" />
                      )}
                      <span>{ex.verificationStatus.replace(/_/g, ' ')}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedExhibit(ex)}
                      className="font-semibold text-[#153827] hover:underline cursor-pointer"
                    >
                      Inspect Accession →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )
        ) : (
          /* INTERNATIONAL MEDIA COLLECTION & RIGHTS INVENTORY */
          <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/64 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] overflow-hidden">
            <div className="p-6 border-b border-black/10 bg-[#FBF9F5]/44 space-y-2">
              <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
                <FileText className="w-3.5 h-3.5" />
                <span>Media Provenance, Copyright & Clearance Registry</span>
              </p>
              <p className="text-sm text-[#121210]/86 max-w-3xl">
                Every visual asset in the Ogume archive is cataloged with source, creator, date,
                location, copyright status, and permission status. Unverified or restricted assets
                are flagged for administrator replacement and never substituted with unrelated
                communities.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-black/15 bg-[#FBF9F5]/52 font-mono uppercase tracking-[0.12em] text-[#121210]/85">
                    <th className="py-3.5 px-4">Accession</th>
                    <th className="py-3.5 px-4">Title & Location</th>
                    <th className="py-3.5 px-4">Source & Creator</th>
                    <th className="py-3.5 px-4">Date</th>
                    <th className="py-3.5 px-4">Copyright & Permission</th>
                    <th className="py-3.5 px-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-[#EFEAE0]/35">
                      <td className="py-4 px-4 font-mono tabular-nums text-[#5B3212] whitespace-nowrap">
                        {item.accessionNumber}
                      </td>
                      <td className="py-4 px-4">
                        <button
                          type="button"
                          onClick={() => setSelectedExhibit(item)}
                          className="font-semibold text-left hover:underline cursor-pointer"
                        >
                          {item.title}
                        </button>
                        <p className="text-[#171614]/60 mt-0.5">{item.location}</p>
                      </td>
                      <td className="py-4 px-4">
                        <p>{item.source}</p>
                        <p className="text-[#171614]/60 mt-0.5">{item.creator}</p>
                      </td>
                      <td className="py-4 px-4 font-mono tabular-nums whitespace-nowrap">
                        {item.dateRecorded}
                      </td>
                      <td className="py-4 px-4">
                        <p>{item.copyrightStatus.replace(/_/g, ' ')}</p>
                        <p className="text-[#171614]/60 mt-0.5">
                          {item.permissionStatus.replace(/_/g, ' ')}
                        </p>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-medium ${
                            item.verificationStatus === 'verified'
                              ? 'text-[#153827]'
                              : 'text-[#5B3212]'
                          }`}
                        >
                          {item.verificationStatus === 'verified' ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <AlertTriangle className="w-3.5 h-3.5" />
                          )}
                          <span>{item.verificationStatus.replace(/_/g, ' ')}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* MUSEUM ACCESSION DETAIL MODAL */}
      {selectedExhibit && (
        <div
          className="fixed inset-0 z-50 bg-[#121210]/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Museum Exhibit ${selectedExhibit.title}`}
        >
          <div className="rounded-2xl bg-[#FBF9F5]/95 backdrop-blur-xl text-[#121210] max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-white/45 shadow-2xl">
            <div className="px-6 py-4 border-b border-black/10 flex items-center justify-between sticky top-0 bg-[#FBF9F5]/95 z-10">
              <p className="font-mono text-xs text-[#5B3212] tabular-nums">
                ACCESSION {selectedExhibit.accessionNumber} · {selectedExhibit.category}
              </p>
              <button
                type="button"
                onClick={() => setSelectedExhibit(null)}
                aria-label="Close Accession Modal"
                className="p-2 rounded-lg border border-black/15 hover:border-[#121210] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-6">
                <MuseumImage
                  src={selectedExhibit.imageUrl}
                  alt={selectedExhibit.title}
                  isPlaceholder={selectedExhibit.isPlaceholder}
                  placeholderLabel={selectedExhibit.source}
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <h2 className="font-serif text-3xl font-medium leading-tight">
                  {selectedExhibit.title}
                </h2>
                <p className="text-sm text-[#121210]/86 leading-[1.7]">
                  {selectedExhibit.description}
                </p>

                <dl className="divide-y divide-black/10 border-y border-black/10 text-xs">
                  <div className="py-2.5 grid grid-cols-3 gap-2 items-baseline">
                    <dt className="museum-kicker text-[10px] text-[#5B3212]">Village / Sector</dt>
                    <dd className="col-span-2">{selectedExhibit.village}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2 items-baseline">
                    <dt className="museum-kicker text-[10px] text-[#5B3212]">Period / Date</dt>
                    <dd className="col-span-2 tabular-nums">{selectedExhibit.period} ({selectedExhibit.dateRecorded})</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2 items-baseline">
                    <dt className="museum-kicker text-[10px] text-[#5B3212]">Medium</dt>
                    <dd className="col-span-2">{selectedExhibit.medium}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2 items-baseline">
                    <dt className="museum-kicker text-[10px] text-[#5B3212]">Provenance</dt>
                    <dd className="col-span-2">{selectedExhibit.provenance}</dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2 items-baseline">
                    <dt className="museum-kicker text-[10px] text-[#5B3212]">Source / Creator</dt>
                    <dd className="col-span-2">
                      {selectedExhibit.source} · {selectedExhibit.creator}
                    </dd>
                  </div>
                  <div className="py-2.5 grid grid-cols-3 gap-2 items-baseline">
                    <dt className="museum-kicker text-[10px] text-[#5B3212]">Rights & Clearance</dt>
                    <dd className="col-span-2">
                      {selectedExhibit.copyrightStatus.replace(/_/g, ' ')} ·{' '}
                      {selectedExhibit.permissionStatus.replace(/_/g, ' ')}
                    </dd>
                  </div>
                </dl>

                {selectedExhibit.originalUrl && selectedExhibit.originalUrl.startsWith('http') && (
                  <a
                    href={selectedExhibit.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#153827] hover:underline"
                  >
                    <span>Verify Original External Source</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {relatedExhibits.length > 0 && (
                  <div className="pt-3">
                    <p className="museum-kicker text-[#5B3212] mb-2">
                      Related Exhibits
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {relatedExhibits.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setSelectedExhibit(rel)}
                          className="text-left p-2.5 rounded-xl bg-[#EFEAE0]/45 border border-black/10 hover:border-[#5B3212] text-xs cursor-pointer"
                        >
                          <p className="font-mono text-[10px] text-[#5B3212]">
                            {rel.accessionNumber}
                          </p>
                          <p className="font-medium line-clamp-2 mt-0.5">{rel.title}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
