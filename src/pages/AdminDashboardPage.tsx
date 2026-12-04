import React, { useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Film,
  Landmark,
  MapPin,
  Plus,
  ScrollText,
  Settings,
  Shield,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHeritageData } from '../context/HeritageDataContext';
import {
  DocumentaryItem,
  EpistemicClassification,
  FestivalEvent,
  HeritageArticle,
  MuseumExhibit,
  SiteConfig,
  UserRole,
  VillageProfile,
} from '../types/heritage';
import { compressImageToDataUrl } from '../utils/imageCompress';

type AdminTab =
  | 'overview'
  | 'articles'
  | 'villages'
  | 'exhibits'
  | 'documentaries'
  | 'festivals'
  | 'memory'
  | 'site'
  | 'users';

export const AdminDashboardPage: React.FC<{ onNavigate: (path: string) => void }> = () => {
  const {
    user,
    role,
    isSuperAdmin,
    isEditorialStaff,
    signInWithGoogle,
    allUsers,
    updateUserRole,
    refreshUsers,
  } = useAuth();
  const {
    villages,
    articles,
    exhibits,
    documentaries,
    festivals,
    memorySubmissions,
    inquiries,
    siteConfig,
    updateVillage,
    saveArticle,
    deleteArticle,
    saveExhibit,
    deleteExhibit,
    saveDocumentary,
    deleteDocumentary,
    saveFestival,
    deleteFestival,
    reviewMemorySubmission,
    deleteMemorySubmission,
    saveSiteConfig,
    updateInquiryStatus,
  } = useHeritageData();

  const [tab, setTab] = useState<AdminTab>('overview');
  const [statusMsg, setStatusMsg] = useState('');

  // Form states for Articles
  const [editingArticle, setEditingArticle] = useState<Partial<HeritageArticle> | null>(null);
  // Form states for Village
  const [editingVillage, setEditingVillage] = useState<VillageProfile | null>(null);
  // Form states for Exhibits
  const [editingExhibit, setEditingExhibit] = useState<Partial<MuseumExhibit> | null>(null);
  // Form states for Documentaries
  const [editingDoc, setEditingDoc] = useState<Partial<DocumentaryItem> | null>(null);
  // Form states for Festivals
  const [editingFestival, setEditingFestival] = useState<Partial<FestivalEvent> | null>(null);
  // Site Config form
  const [configDraft, setConfigDraft] = useState<SiteConfig>(siteConfig);

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-transparent flex items-center justify-center px-6">
        <div className="max-w-lg w-full rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/62 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] text-[#121210] p-8 md:p-10 space-y-5">
          <Shield className="w-7 h-7 text-[#5B3212]" />
          <h1 className="font-serif text-3xl font-semibold">
            Administrator & Curatorial CMS
          </h1>
          <p className="text-sm text-[#121210]/85 leading-relaxed">
            Sign in with an authorized Super Administrator, Editor, or Community Historian Google
            account to manage villages, articles, museum exhibits, documentaries, memory
            moderation, and site configuration.
          </p>
          <button
            type="button"
            onClick={() => void signInWithGoogle()}
            className="px-6 py-3 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
          >
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  if (!isEditorialStaff) {
    return (
      <div className="min-h-[75vh] bg-transparent flex items-center justify-center px-6">
        <div className="max-w-lg w-full rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/62 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] text-[#121210] p-8 space-y-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#5B3212]">
            Role: {role}
          </p>
          <h1 className="font-serif text-3xl font-semibold">Editorial Clearance Required</h1>
          <p className="text-sm text-[#121210]/85 leading-relaxed">
            Signed in as {user.email}. Your current role ({role}) allows community submissions in the
            Digital Memory Project, while CMS publishing is reserved for Super Administrators,
            Editors, and Community Historians.
          </p>
        </div>
      </div>
    );
  }

  const pendingMemories = memorySubmissions.filter((m) => m.approvalStatus === 'pending');
  const correctionRequests = memorySubmissions.filter(
    (m) => m.correctionRequested || m.removalRequested,
  );
  const flaggedMedia = exhibits.filter((e) => e.verificationStatus === 'flagged_for_replacement');

  const notify = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 4000);
  };

  return (
    <div className="bg-transparent text-[#121210] min-h-screen pb-24">
      {/* Header */}
      <section className="bg-[#121210]/55 backdrop-blur-sm text-[#FBF9F5] py-12 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="museum-kicker text-[#C59B4F]">
              Curatorial CMS · Role: {role.replace('_', ' ')}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-medium tracking-[-0.005em] mt-1">
              Ogume Heritage Administration Console
            </h1>
          </div>
          <p className="text-xs text-[#FBF9F5]/75">{user.email}</p>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-8">
        <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/62 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-8 space-y-8">
        {statusMsg && (
          <div className="p-4 rounded-xl bg-[#153827] text-[#FBF9F5] text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C59B4F]" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-black/10 pb-4">
          {(
            [
              ['overview', 'Overview', Shield],
              ['articles', 'Articles & News', FileText],
              ['villages', 'Seven Villages', MapPin],
              ['exhibits', 'Museum & Media', Landmark],
              ['documentaries', 'Documentaries', Film],
              ['festivals', 'Festivals', ScrollText],
              ['memory', `Memory Queue (${pendingMemories.length})`, ScrollText],
              ['site', 'Homepage & SEO', Settings],
              ['users', 'Users & Inquiries', Users],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id as AdminTab);
                if (id === 'users' && isSuperAdmin) void refreshUsers();
                if (id === 'site') setConfigDraft(siteConfig);
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                tab === id
                  ? 'bg-[#121210] text-[#FBF9F5]'
                  : 'bg-[#FBF9F5]/52 text-[#121210]/85 hover:text-[#121210]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* 1. OVERVIEW */}
        {tab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/46 p-6">
                <p className="museum-kicker text-[10px] text-[#5B3212]">Pending Memory Submissions</p>
                <p className="font-serif text-4xl font-medium mt-2 tabular-nums">
                  {pendingMemories.length}
                </p>
              </div>
              <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/46 p-6">
                <p className="museum-kicker text-[10px] text-[#5B3212]">Correction / Removal Requests</p>
                <p className="font-serif text-4xl font-medium mt-2 tabular-nums">
                  {correctionRequests.length}
                </p>
              </div>
              <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/46 p-6">
                <p className="museum-kicker text-[10px] text-[#5B3212]">Flagged Media Slots</p>
                <p className="font-serif text-4xl font-medium mt-2 tabular-nums">
                  {flaggedMedia.length}
                </p>
              </div>
              <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/46 p-6">
                <p className="museum-kicker text-[10px] text-[#5B3212]">Published Articles</p>
                <p className="font-serif text-4xl font-medium mt-2 tabular-nums">
                  {articles.filter((a) => a.status === 'published').length}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/46 p-6 space-y-3">
              <h2 className="font-serif text-2xl font-medium">
                Curatorial Verification Priorities
              </h2>
              <ul className="text-sm text-[#121210]/85 space-y-2">
                <li>
                  • {flaggedMedia.length} archival media slots are flagged for verified Ogume
                  community photograph/map uploads.
                </li>
                <li>
                  • {villages.filter((v) => v.verificationStatus !== 'verified_community_record').length}{' '}
                  of 7 village profiles invite formal elder council verification.
                </li>
                <li>• Open inquiries logged: {inquiries.length}</li>
              </ul>
            </div>
          </div>
        )}

        {/* 2. ARTICLES & NEWS CMS */}
        {tab === 'articles' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl font-semibold">Articles, Monographs & News</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingArticle({
                    slug: '',
                    title: '',
                    category: 'Community News',
                    pageTarget: 'news',
                    summary: '',
                    body: '',
                    epistemicClassification: 'documented_history',
                    citations: '',
                    authorName: user.displayName || 'Ogume Editor',
                    status: 'published',
                  })
                }
                className="px-4 py-2 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Article</span>
              </button>
            </div>

            {editingArticle && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await saveArticle({
                    id: editingArticle.id,
                    slug:
                      editingArticle.slug ||
                      (editingArticle.title || 'article')
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, '-'),
                    title: editingArticle.title || 'Untitled',
                    category: editingArticle.category || 'Community News',
                    pageTarget: editingArticle.pageTarget || 'news',
                    summary: editingArticle.summary || '',
                    body: editingArticle.body || '',
                    epistemicClassification:
                      (editingArticle.epistemicClassification as EpistemicClassification) ||
                      'documented_history',
                    citations: editingArticle.citations || '',
                    authorName: editingArticle.authorName || 'Ogume Editor',
                    publishedDate: '2026',
                    status: editingArticle.status || 'published',
                  });
                  setEditingArticle(null);
                  notify('Article saved to Firestore.');
                }}
                className="rounded-xl border border-black/15 bg-[#FBF9F5]/50 p-6 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Title"
                    value={editingArticle.title || ''}
                    onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <input
                    type="text"
                    placeholder="Category (e.g., Community News)"
                    value={editingArticle.category || ''}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, category: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <select
                    value={editingArticle.pageTarget || 'news'}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, pageTarget: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  >
                    <option value="news">Target: Community News</option>
                    <option value="history">Target: History of Ogume</option>
                    <option value="origins">Target: Origins & Heritage</option>
                    <option value="nduku-festival">Target: Nduku Festival</option>
                    <option value="ikenge-festival">Target: Ikenge Festival</option>
                    <option value="culture">Target: Culture & Traditions</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <select
                    value={editingArticle.epistemicClassification || 'documented_history'}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        epistemicClassification: e.target.value as EpistemicClassification,
                      })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  >
                    <option value="documented_history">Documented History</option>
                    <option value="oral_tradition">Oral Tradition</option>
                    <option value="community_account">Community Account</option>
                    <option value="contemporary_interpretation">Contemporary Interpretation</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Author / Custodian Name"
                    value={editingArticle.authorName || ''}
                    onChange={(e) =>
                      setEditingArticle({ ...editingArticle, authorName: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <select
                    value={editingArticle.status || 'published'}
                    onChange={(e) =>
                      setEditingArticle({
                        ...editingArticle,
                        status: e.target.value as 'draft' | 'published',
                      })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder="Summary"
                  value={editingArticle.summary || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, summary: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <textarea
                  rows={6}
                  required
                  placeholder="Full Article Body"
                  value={editingArticle.body || ''}
                  onChange={(e) => setEditingArticle({ ...editingArticle, body: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <input
                  type="text"
                  placeholder="Sources & Citations"
                  value={editingArticle.citations || ''}
                  onChange={(e) =>
                    setEditingArticle({ ...editingArticle, citations: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#153827] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Article
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="px-4 py-2 rounded-lg border border-black/15 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-xl overflow-hidden divide-y divide-black/10 border border-black/10 bg-[#FBF9F5]/68">
              {articles.map((art) => (
                <div key={art.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#5B3212]">
                      {art.status.toUpperCase()} · {art.category} · Target: /{art.pageTarget}
                    </p>
                    <p className="font-serif text-xl font-semibold">{art.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingArticle(art)}
                      className="px-3 py-1.5 rounded-lg border border-black/15 text-xs cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteArticle(art.id);
                        notify('Article deleted.');
                      }}
                      className="p-1.5 rounded-lg border border-red-900/25 text-red-900 cursor-pointer"
                      aria-label={`Delete ${art.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. SEVEN VILLAGES REGISTRY */}
        {tab === 'villages' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-semibold">
              Manage & Verify the Seven Villages
            </h2>
            {editingVillage && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await updateVillage(editingVillage);
                  setEditingVillage(null);
                  notify(`${editingVillage.name} profile verified and saved.`);
                }}
                className="rounded-xl border border-black/15 bg-[#FBF9F5]/50 p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-semibold">
                    Editing: {editingVillage.name}
                  </h3>
                  <select
                    value={editingVillage.verificationStatus}
                    onChange={(e) =>
                      setEditingVillage({
                        ...editingVillage,
                        verificationStatus: e.target.value as VillageProfile['verificationStatus'],
                      })
                    }
                    className="px-3 py-2 text-xs rounded-lg bg-white/85 border border-black/15"
                  >
                    <option value="verified_community_record">Verified Community Record</option>
                    <option value="oral_tradition_pending_review">Oral Tradition Pending Review</option>
                    <option value="requires_elder_verification">Requires Elder Verification</option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  value={editingVillage.historicalBackground}
                  onChange={(e) =>
                    setEditingVillage({ ...editingVillage, historicalBackground: e.target.value })
                  }
                  placeholder="Historical Background"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <textarea
                    rows={3}
                    value={editingVillage.lineageInfo}
                    onChange={(e) =>
                      setEditingVillage({ ...editingVillage, lineageInfo: e.target.value })
                    }
                    placeholder="Ancestral & Lineage Information"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <textarea
                    rows={3}
                    value={editingVillage.traditionalInstitutions}
                    onChange={(e) =>
                      setEditingVillage({
                        ...editingVillage,
                        traditionalInstitutions: e.target.value,
                      })
                    }
                    placeholder="Traditional Institutions"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <textarea
                    rows={3}
                    value={editingVillage.culturalPractices}
                    onChange={(e) =>
                      setEditingVillage({ ...editingVillage, culturalPractices: e.target.value })
                    }
                    placeholder="Cultural Practices"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <textarea
                    rows={3}
                    value={editingVillage.landmarks}
                    onChange={(e) =>
                      setEditingVillage({ ...editingVillage, landmarks: e.target.value })
                    }
                    placeholder="Notable Landmarks"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                </div>
                <input
                  type="text"
                  value={editingVillage.sourceCitations}
                  onChange={(e) =>
                    setEditingVillage({ ...editingVillage, sourceCitations: e.target.value })
                  }
                  placeholder="Sources & Citations"
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#153827] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Village Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingVillage(null)}
                    className="px-4 py-2 rounded-lg border border-black/15 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {villages.map((v) => (
                <div
                  key={v.id}
                  className="rounded-xl border border-black/10 bg-[#FBF9F5]/68 p-5 flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#5B3212]">
                      {v.verificationStatus.replace(/_/g, ' ')}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold">{v.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingVillage(v)}
                    className="px-4 py-2 rounded-lg border border-black/15 text-xs font-medium hover:border-[#121210] cursor-pointer"
                  >
                    Edit & Verify
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. MUSEUM EXHIBITS & MEDIA INVENTORY */}
        {tab === 'exhibits' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl font-semibold">
                Museum Exhibits & Media Inventory
              </h2>
              <button
                type="button"
                onClick={() =>
                  setEditingExhibit({
                    accessionNumber: `OGM-ACC-${new Date().getFullYear()}-${exhibits.length + 1}`,
                    title: '',
                    category: 'Historical Photographs',
                    period: '',
                    village: 'Ogbe-Ogume',
                    description: '',
                    provenance: '',
                    medium: 'Archival Photograph',
                    source: '',
                    creator: '',
                    originalUrl: '',
                    dateRecorded: '',
                    location: 'Ogume, Delta State',
                    copyrightStatus: 'community_authorized',
                    permissionStatus: 'cleared_for_publication',
                    verificationStatus: 'verified',
                    imageUrl: '',
                    isPlaceholder: false,
                    status: 'published',
                  })
                }
                className="px-4 py-2 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Exhibit / Photograph</span>
              </button>
            </div>

            {editingExhibit && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await saveExhibit({
                    id: editingExhibit.id,
                    accessionNumber: editingExhibit.accessionNumber || 'OGM-NEW',
                    title: editingExhibit.title || 'Untitled Exhibit',
                    category:
                      (editingExhibit.category as MuseumExhibit['category']) ||
                      'Historical Photographs',
                    period: editingExhibit.period || '20th Century',
                    village: editingExhibit.village || 'Ogume',
                    description: editingExhibit.description || '',
                    provenance: editingExhibit.provenance || '',
                    medium: editingExhibit.medium || '',
                    source: editingExhibit.source || '',
                    creator: editingExhibit.creator || '',
                    originalUrl: editingExhibit.originalUrl || '',
                    dateRecorded: editingExhibit.dateRecorded || '',
                    location: editingExhibit.location || 'Ogume',
                    copyrightStatus: editingExhibit.copyrightStatus || 'community_authorized',
                    permissionStatus: editingExhibit.permissionStatus || 'cleared_for_publication',
                    verificationStatus: editingExhibit.verificationStatus || 'verified',
                    imageUrl: editingExhibit.imageUrl || '',
                    isPlaceholder: !editingExhibit.imageUrl,
                    status: editingExhibit.status || 'published',
                  });
                  setEditingExhibit(null);
                  notify('Museum exhibit saved.');
                }}
                className="rounded-xl border border-black/15 bg-[#FBF9F5]/50 p-6 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Accession Number"
                    value={editingExhibit.accessionNumber || ''}
                    onChange={(e) =>
                      setEditingExhibit({ ...editingExhibit, accessionNumber: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Exhibit Title"
                    value={editingExhibit.title || ''}
                    onChange={(e) =>
                      setEditingExhibit({ ...editingExhibit, title: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <input
                    type="text"
                    placeholder="Village / Sector"
                    value={editingExhibit.village || ''}
                    onChange={(e) =>
                      setEditingExhibit({ ...editingExhibit, village: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    placeholder="Source"
                    value={editingExhibit.source || ''}
                    onChange={(e) =>
                      setEditingExhibit({ ...editingExhibit, source: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <input
                    type="text"
                    placeholder="Creator / Photographer"
                    value={editingExhibit.creator || ''}
                    onChange={(e) =>
                      setEditingExhibit({ ...editingExhibit, creator: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <select
                    value={editingExhibit.verificationStatus || 'verified'}
                    onChange={(e) =>
                      setEditingExhibit({
                        ...editingExhibit,
                        verificationStatus: e.target.value as MuseumExhibit['verificationStatus'],
                      })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  >
                    <option value="verified">Verified</option>
                    <option value="flagged_for_replacement">Flagged for Replacement</option>
                    <option value="under_review">Under Review</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/85 border border-black/15 text-xs cursor-pointer">
                    <Upload className="w-4 h-4 text-[#5B3212]" />
                    <span>
                      {editingExhibit.imageUrl
                        ? 'Replace Uploaded Image'
                        : 'Upload Photograph (Auto-Compressed)'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const dataUrl = await compressImageToDataUrl(file);
                        setEditingExhibit({
                          ...editingExhibit,
                          imageUrl: dataUrl,
                          isPlaceholder: false,
                          verificationStatus: 'verified',
                        });
                      }}
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    placeholder="Or Image URL"
                    value={editingExhibit.imageUrl || ''}
                    onChange={(e) =>
                      setEditingExhibit({
                        ...editingExhibit,
                        imageUrl: e.target.value,
                        isPlaceholder: !e.target.value,
                      })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Curatorial Description & Provenance"
                  value={editingExhibit.description || ''}
                  onChange={(e) =>
                    setEditingExhibit({ ...editingExhibit, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#153827] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Exhibit
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingExhibit(null)}
                    className="px-4 py-2 rounded-lg border border-black/15 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-xl overflow-hidden divide-y divide-black/10 border border-black/10 bg-[#FBF9F5]/68">
              {exhibits.map((ex) => (
                <div key={ex.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#5B3212]">
                      {ex.accessionNumber} · {ex.verificationStatus.replace(/_/g, ' ')}
                    </p>
                    <p className="font-serif text-xl font-semibold">{ex.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingExhibit(ex)}
                      className="px-3 py-1.5 rounded-lg border border-black/15 text-xs cursor-pointer"
                    >
                      Edit / Upload Media
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteExhibit(ex.id);
                        notify('Exhibit removed.');
                      }}
                      className="p-1.5 rounded-lg border border-red-900/25 text-red-900 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. DOCUMENTARIES */}
        {tab === 'documentaries' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl font-semibold">Documentary Collections</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingDoc({
                    title: '',
                    collectionName: 'Elder Testimonies',
                    duration: '15:00',
                    year: '2026',
                    village: 'Ogbe-Ogume',
                    sourceType: 'youtube',
                    videoUrl: '',
                    thumbnailUrl: '',
                    description: '',
                    subtitlesSummary: '',
                    speakerOrDirector: '',
                    permissionStatus: 'cleared_for_publication',
                    status: 'published',
                  })
                }
                className="px-4 py-2 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Documentary</span>
              </button>
            </div>

            {editingDoc && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await saveDocumentary({
                    id: editingDoc.id,
                    title: editingDoc.title || 'Untitled Film',
                    collectionName:
                      (editingDoc.collectionName as DocumentaryItem['collectionName']) ||
                      'Elder Testimonies',
                    duration: editingDoc.duration || '15:00',
                    year: editingDoc.year || '2026',
                    village: editingDoc.village || 'Ogume',
                    sourceType: editingDoc.sourceType || 'youtube',
                    videoUrl: editingDoc.videoUrl || '',
                    thumbnailUrl: editingDoc.thumbnailUrl || '',
                    description: editingDoc.description || '',
                    subtitlesSummary: editingDoc.subtitlesSummary || '',
                    speakerOrDirector: editingDoc.speakerOrDirector || '',
                    permissionStatus:
                      editingDoc.permissionStatus || 'cleared_for_publication',
                    status: editingDoc.status || 'published',
                  });
                  setEditingDoc(null);
                  notify('Documentary saved.');
                }}
                className="rounded-xl border border-black/15 bg-[#FBF9F5]/50 p-6 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Documentary Title"
                    value={editingDoc.title || ''}
                    onChange={(e) => setEditingDoc({ ...editingDoc, title: e.target.value })}
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <select
                    value={editingDoc.sourceType || 'youtube'}
                    onChange={(e) =>
                      setEditingDoc({
                        ...editingDoc,
                        sourceType: e.target.value as DocumentaryItem['sourceType'],
                      })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  >
                    <option value="youtube">YouTube Embed URL</option>
                    <option value="direct">Direct MP4/WebM URL</option>
                    <option value="archival_placeholder">Archival Screening Slot</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Video URL (YouTube or MP4)"
                    value={editingDoc.videoUrl || ''}
                    onChange={(e) => setEditingDoc({ ...editingDoc, videoUrl: e.target.value })}
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Description"
                  value={editingDoc.description || ''}
                  onChange={(e) => setEditingDoc({ ...editingDoc, description: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#153827] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Documentary
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingDoc(null)}
                    className="px-4 py-2 rounded-lg border border-black/15 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-xl overflow-hidden divide-y divide-black/10 border border-black/10 bg-[#FBF9F5]/68">
              {documentaries.map((doc) => (
                <div key={doc.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#5B3212]">
                      {doc.collectionName} · {doc.sourceType}
                    </p>
                    <p className="font-serif text-xl font-semibold">{doc.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingDoc(doc)}
                      className="px-3 py-1.5 rounded-lg border border-black/15 text-xs cursor-pointer"
                    >
                      Edit Video
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteDocumentary(doc.id);
                        notify('Documentary deleted.');
                      }}
                      className="p-1.5 rounded-lg border border-red-900/25 text-red-900 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. FESTIVALS & CALENDAR */}
        {tab === 'festivals' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-3xl font-semibold">Manage Festivals & Events</h2>
              <button
                type="button"
                onClick={() =>
                  setEditingFestival({
                    title: '',
                    festivalType: 'Cultural Festival',
                    monthIndex: 11,
                    dateLabel: 'November',
                    village: 'All Seven Villages',
                    description: '',
                    significance: '',
                    isSacredRestricted: false,
                    status: 'published',
                  })
                }
                className="px-4 py-2 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Event</span>
              </button>
            </div>

            {editingFestival && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  await saveFestival({
                    id: editingFestival.id,
                    title: editingFestival.title || 'Community Event',
                    festivalType: editingFestival.festivalType || 'Cultural Festival',
                    monthIndex: editingFestival.monthIndex || 11,
                    dateLabel: editingFestival.dateLabel || 'Annual',
                    village: editingFestival.village || 'Ogume',
                    description: editingFestival.description || '',
                    significance: editingFestival.significance || '',
                    isSacredRestricted: Boolean(editingFestival.isSacredRestricted),
                    status: editingFestival.status || 'published',
                  });
                  setEditingFestival(null);
                  notify('Festival calendar updated.');
                }}
                className="rounded-xl border border-black/15 bg-[#FBF9F5]/50 p-6 space-y-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Event Title"
                    value={editingFestival.title || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, title: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Date / Season Label"
                    value={editingFestival.dateLabel || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, dateLabel: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Village(s)"
                    value={editingFestival.village || ''}
                    onChange={(e) =>
                      setEditingFestival({ ...editingFestival, village: e.target.value })
                    }
                    className="px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Event Description"
                  value={editingFestival.description || ''}
                  onChange={(e) =>
                    setEditingFestival({ ...editingFestival, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-lg bg-[#153827] text-white text-xs font-semibold cursor-pointer"
                  >
                    Save Event
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingFestival(null)}
                    className="px-4 py-2 rounded-lg border border-black/15 text-xs cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="rounded-xl overflow-hidden divide-y divide-black/10 border border-black/10 bg-[#FBF9F5]/68">
              {festivals.map((f) => (
                <div key={f.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] text-[#5B3212]">{f.dateLabel}</p>
                    <p className="font-serif text-xl font-semibold">{f.title}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingFestival(f)}
                      className="px-3 py-1.5 rounded-lg border border-black/15 text-xs cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteFestival(f.id);
                        notify('Event removed.');
                      }}
                      className="p-1.5 rounded-lg border border-red-900/25 text-red-900 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. MEMORY PROJECT MODERATION QUEUE */}
        {tab === 'memory' && (
          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-semibold">
              Memory Project Editorial Review Queue
            </h2>
            <div className="space-y-4">
              {memorySubmissions.map((m) => (
                <div key={m.id} className="rounded-xl border border-black/10 bg-[#FBF9F5]/68 p-6 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs text-[#5B3212]">
                      {m.approvalStatus.toUpperCase()} · {m.verificationStatus.replace(/_/g, ' ')}{' '}
                      · {m.locationVillage}
                    </p>
                    <p className="text-xs text-[#121210]/72">By {m.contributorName}</p>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold">{m.title}</h3>
                  <p className="text-sm text-[#121210]/85">{m.description}</p>
                  {m.correctionNote && (
                    <p className="text-xs rounded-lg bg-[#EFEAE0]/70 p-3">
                      Contributor Note: {m.correctionNote}
                    </p>
                  )}
                  <div className="pt-3 border-t border-black/10 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await reviewMemorySubmission(m.id, {
                          approvalStatus: 'approved',
                          verificationStatus: 'community_verified',
                          correctionRequested: false,
                          removalRequested: false,
                        });
                        notify(`Approved "${m.title}".`);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#153827] text-white text-xs font-semibold cursor-pointer"
                    >
                      Approve & Publish
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await reviewMemorySubmission(m.id, {
                          approvalStatus: 'approved',
                          verificationStatus: 'elder_endorsed',
                          correctionRequested: false,
                          removalRequested: false,
                        });
                        notify(`Marked "${m.title}" Elder Endorsed.`);
                      }}
                      className="px-3.5 py-1.5 rounded-lg bg-[#A47E3B] text-[#121210] text-xs font-semibold cursor-pointer"
                    >
                      Elder Endorse
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await reviewMemorySubmission(m.id, {
                          approvalStatus: 'rejected',
                          verificationStatus: m.verificationStatus,
                        });
                        notify(`Rejected "${m.title}".`);
                      }}
                      className="px-3.5 py-1.5 rounded-lg border border-black/20 text-xs cursor-pointer"
                    >
                      Reject
                    </button>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteMemorySubmission(m.id);
                          notify('Submission deleted.');
                        }}
                        className="px-3.5 py-1.5 rounded-lg border border-red-900/30 text-red-900 text-xs cursor-pointer"
                      >
                        Delete Permanently
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 8. HOMEPAGE, SEO & NAVIGATION */}
        {tab === 'site' && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await saveSiteConfig(configDraft);
              notify('Homepage, SEO metadata, and Navigation saved.');
            }}
            className="rounded-xl border border-black/10 bg-[#FBF9F5]/50 p-6 md:p-8 space-y-5 max-w-3xl"
          >
            <h2 className="font-serif text-3xl font-semibold">
              Homepage, SEO Metadata & Navigation
            </h2>
            {!isSuperAdmin && (
              <p className="text-xs text-[#5B3212]">
                Note: Only Super Administrators can commit site-wide configuration changes.
              </p>
            )}
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={configDraft.heroTitle}
                  onChange={(e) => setConfigDraft({ ...configDraft, heroTitle: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Official Identity Tagline</label>
                <input
                  type="text"
                  value={configDraft.heroTagline}
                  onChange={(e) => setConfigDraft({ ...configDraft, heroTagline: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Hero Subtitle</label>
                <textarea
                  rows={2}
                  value={configDraft.heroSubtitle}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, heroSubtitle: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Announcement Strip</label>
                <input
                  type="text"
                  value={configDraft.announcementBanner}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, announcementBanner: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">SEO Document Title</label>
                <input
                  type="text"
                  value={configDraft.seoTitle}
                  onChange={(e) => setConfigDraft({ ...configDraft, seoTitle: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">SEO Meta Description</label>
                <textarea
                  rows={2}
                  value={configDraft.seoDescription}
                  onChange={(e) =>
                    setConfigDraft({ ...configDraft, seoDescription: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm rounded-lg bg-white/85 border border-black/15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Top Navigation Links (JSON Array, max 5)
                </label>
                <textarea
                  rows={3}
                  value={configDraft.navOrder}
                  onChange={(e) => setConfigDraft({ ...configDraft, navOrder: e.target.value })}
                  className="w-full px-3 py-2 text-xs font-mono rounded-lg bg-white/85 border border-black/15"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={!isSuperAdmin}
              className="px-6 py-2.5 rounded-lg bg-[#121210] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Publish Site Configuration
            </button>
          </form>
        )}

        {/* 9. USERS, RBAC PERMISSIONS & INQUIRIES */}
        {tab === 'users' && (
          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-semibold">
                User Roles & Contributor Permissions
              </h2>
              {!isSuperAdmin ? (
                <p className="text-sm text-[#121210]/75">
                  Only Super Administrators can view all user accounts and assign editorial roles.
                </p>
              ) : (
                <div className="rounded-xl overflow-hidden border border-black/10 bg-[#FBF9F5]/68 divide-y divide-black/10">
                  {allUsers.map((u) => (
                    <div
                      key={u.uid}
                      className="p-4 flex flex-wrap items-center justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-semibold">{u.displayName}</p>
                        <p className="text-xs text-[#121210]/70">{u.email}</p>
                      </div>
                      <select
                        value={u.role}
                        onChange={async (e) => {
                          await updateUserRole(u.uid, e.target.value as UserRole);
                          notify(`Updated role for ${u.displayName}.`);
                        }}
                        aria-label={`Role for ${u.displayName}`}
                        className="px-3 py-1.5 text-xs rounded-lg bg-white/85 border border-black/15"
                      >
                        <option value="member">Member</option>
                        <option value="contributor">Approved Contributor</option>
                        <option value="historian">Community Historian</option>
                        <option value="editor">Editor</option>
                        <option value="super_admin">Super Administrator</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-semibold">
                Heritage Correspondence & Inquiries ({inquiries.length})
              </h2>
              <div className="rounded-xl overflow-hidden border border-black/10 bg-[#FBF9F5]/68 divide-y divide-black/10">
                {inquiries.length === 0 ? (
                  <p className="p-6 text-sm text-[#121210]/70">No inquiries recorded yet.</p>
                ) : (
                  inquiries.map((inq) => (
                    <div key={inq.id} className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[#5B3212]">
                          {inq.topic.replace(/_/g, ' ')} · {inq.villageFocus || 'General'}
                        </span>
                        <select
                          value={inq.status}
                          onChange={async (e) => {
                            await updateInquiryStatus(
                              inq.id,
                              e.target.value as 'new' | 'reviewed' | 'archived',
                            );
                            notify('Inquiry status updated.');
                          }}
                          className="px-2 py-1 rounded-lg bg-white/85 border border-black/15 text-xs"
                        >
                          <option value="new">New</option>
                          <option value="reviewed">Reviewed</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                      <p className="font-semibold text-sm">{inq.senderName}</p>
                      <p className="text-sm text-[#121210]/85">{inq.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
};
