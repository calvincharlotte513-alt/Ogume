import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Edit3,
  ScrollText,
  Trash2,
  Upload,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useHeritageData } from '../context/HeritageDataContext';
import { MemorySubmissionType } from '../types/heritage';
import { compressImageToDataUrl } from '../utils/imageCompress';

interface MemoryProjectPageProps {
  onNavigate: (path: string) => void;
}

const SUBMISSION_TYPES: { value: MemorySubmissionType; label: string }[] = [
  { value: 'historical_photograph', label: 'Historical Photograph' },
  { value: 'family_picture', label: 'Old Family Picture' },
  { value: 'traditional_song', label: 'Traditional Song' },
  { value: 'cultural_video', label: 'Cultural Video' },
  { value: 'historical_document', label: 'Historical Document' },
  { value: 'audio_recording', label: 'Audio Recording' },
  { value: 'elder_interview', label: 'Interview with Elder' },
  { value: 'ancestral_story', label: 'Ancestral Story' },
  { value: 'village_history', label: 'Village History' },
  { value: 'disappearing_tradition', label: 'Disappearing Tradition Record' },
];

export const MemoryProjectPage: React.FC<MemoryProjectPageProps> = ({ onNavigate }) => {
  const { user, signInWithGoogle, isApprovedContributor } = useAuth();
  const { memorySubmissions, submitMemory, requestMemoryAction } = useHeritageData();

  const [tab, setTab] = useState<'gallery' | 'submit' | 'mine'>('gallery');
  const [villageFilter, setVillageFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  // Form states
  const [contributorName, setContributorName] = useState(user?.displayName || '');
  const [submissionType, setSubmissionType] =
    useState<MemorySubmissionType>('historical_photograph');
  const [title, setTitle] = useState('');
  const [dateCaptured, setDateCaptured] = useState('');
  const [locationVillage, setLocationVillage] = useState('Ogbe-Ogume');
  const [description, setDescription] = useState('');
  const [permissionStatement, setPermissionStatement] = useState(
    'I confirm I hold family or creator authority over this material and grant the Ogume Digital Heritage Museum permission to preserve and display it.',
  );
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [mediaDataUrl, setMediaDataUrl] = useState('');
  const [externalMediaUrl, setExternalMediaUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Correction / Removal modal state
  const [actionModal, setActionModal] = useState<{
    id: string;
    title: string;
    action: 'correction' | 'removal';
  } | null>(null);
  const [actionNote, setActionNote] = useState('');

  const approvedPublic = memorySubmissions.filter((m) => {
    if (m.approvalStatus !== 'approved') return false;
    const matchVillage =
      villageFilter === 'All' ||
      m.locationVillage.toLowerCase().includes(villageFilter.toLowerCase());
    const matchType = typeFilter === 'All' || m.submissionType === typeFilter;
    return matchVillage && matchType;
  });

  const mySubmissions = user
    ? memorySubmissions.filter((m) => m.submitterUid === user.uid)
    : [];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubmitError('');
    try {
      const compressed = await compressImageToDataUrl(file);
      setMediaDataUrl(compressed);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to process image.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitSuccess(false);
    if (!user) return;
    if (!permissionGranted) {
      setSubmitError('Please confirm archival permission before submitting.');
      return;
    }
    if (description.trim().length < 10) {
      setSubmitError('Please provide at least 10 characters describing the memory or context.');
      return;
    }

    setSubmitting(true);
    try {
      await submitMemory({
        contributorName: (contributorName || user.displayName || 'Community Contributor').trim(),
        submissionType,
        title: title.trim(),
        dateCaptured: dateCaptured.trim() || 'Date Unspecified',
        locationVillage,
        description: description.trim(),
        permissionGranted: true,
        permissionStatement: permissionStatement.trim(),
        mediaDataUrl: mediaDataUrl || undefined,
        externalMediaUrl: externalMediaUrl.trim() || undefined,
      });
      setSubmitSuccess(true);
      setTitle('');
      setDateCaptured('');
      setDescription('');
      setMediaDataUrl('');
      setExternalMediaUrl('');
      setPermissionGranted(false);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRequestAction = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionModal) return;
    await requestMemoryAction(
      actionModal.id,
      actionModal.action,
      actionNote.trim() || 'Requested by original contributor.',
    );
    setActionModal(null);
    setActionNote('');
  };

  return (
    <div className="bg-transparent text-[#121210] pb-24">
      <section className="bg-[#153827]/64 backdrop-blur-sm text-[#FBF9F5] py-16 md:py-24 border-b border-white/15">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 space-y-5">
          <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
            <ScrollText className="w-3.5 h-3.5" />
            <span>Community Preservation Initiative</span>
          </p>
          <h1 className="museum-page-title tracking-[-0.005em]">
            The Ogume Digital Memory Project
          </h1>
          <p className="text-base md:text-lg text-[#FBF9F5]/85 max-w-3xl leading-[1.7]">
            Preserving the lived memories of present and future generations. Contribute verified
            family photographs, elder interviews, traditional songs, village histories, and records
            of disappearing traditions.
          </p>

          <div className="pt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab('gallery')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                tab === 'gallery'
                  ? 'bg-[#C59B4F] text-[#121210]'
                  : 'border border-white/25 text-[#FBF9F5]'
              }`}
            >
              Public Memory Archive ({approvedPublic.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('submit')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                tab === 'submit'
                  ? 'bg-[#C59B4F] text-[#121210]'
                  : 'border border-white/25 text-[#FBF9F5]'
              }`}
            >
              Submit a Memory
            </button>
            {user && (
              <button
                type="button"
                onClick={() => setTab('mine')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer transition-colors ${
                  tab === 'mine'
                    ? 'bg-[#C59B4F] text-[#121210]'
                    : 'border border-white/25 text-[#FBF9F5]'
                }`}
              >
                My Submissions ({mySubmissions.length})
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-12">
        {tab === 'gallery' && (
          <div className="space-y-8">
            <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Filter by Village / Quarter</label>
                <select
                  value={villageFilter}
                  onChange={(e) => setVillageFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/82 border border-black/15"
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
              <div>
                <label className="block text-xs font-medium mb-1">Filter by Memory Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/82 border border-black/15"
                >
                  <option value="All">All Contribution Types</option>
                  {SUBMISSION_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {approvedPublic.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-6 md:p-8 space-y-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B3212]">
                    <span>{item.submissionType.replace(/_/g, ' ')}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.locationVillage}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.dateCaptured}</span>
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl font-medium">{item.title}</h2>
                  {item.mediaDataUrl && (
                    <div className="aspect-[16/10] rounded-xl bg-black overflow-hidden border border-black/10">
                      <img
                        src={item.mediaDataUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <p className="text-sm text-[#121210]/86 leading-[1.7]">{item.description}</p>
                  <div className="pt-3 border-t border-black/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#121210]/72">
                    <span>Contributor: {item.contributorName}</span>
                    <span className="inline-flex items-center gap-1 text-[#153827]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {item.verificationStatus.replace(/_/g, ' ')}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === 'submit' && (
          <div className="max-w-3xl mx-auto rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/62 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 space-y-6">
            <div>
              <p className="museum-kicker text-[#5B3212]">
                Editorial Moderation Queue
              </p>
              <h2 className="font-serif text-3xl font-medium mt-1">
                Contribute to the Ogume Digital Memory Project
              </h2>
              <p className="text-sm text-[#121210]/85 mt-2 leading-relaxed">
                {isApprovedContributor
                  ? 'Your account holds Approved Contributor / Editorial status. Records are published with verification tracking.'
                  : 'All community submissions enter an editorial & historian review queue before becoming publicly visible.'}
              </p>
            </div>

            {!user ? (
              <div className="rounded-xl bg-[#FBF9F5]/46 border border-black/10 p-6 space-y-4">
                <p className="text-sm text-[#121210]/85">
                  Please sign in with Google so your submission can be attributed accurately and so
                  you retain the ability to request corrections or removal later.
                </p>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="px-6 py-3 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
                >
                  Sign In with Google to Submit
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-5">
                {submitSuccess && (
                  <div className="p-4 rounded-xl bg-[#153827] text-[#FBF9F5] text-xs flex items-center justify-between gap-4">
                    <span>
                      Submission received! You can track review status or request edits under “My
                      Submissions”.
                    </span>
                    <button
                      type="button"
                      onClick={() => setTab('mine')}
                      className="text-[#C59B4F] underline cursor-pointer shrink-0"
                    >
                      View My Submissions
                    </button>
                  </div>
                )}
                {submitError && (
                  <div className="p-3 rounded-xl bg-red-900/10 border border-red-900/30 text-xs text-red-900">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">Contributor Name *</label>
                    <input
                      type="text"
                      required
                      value={contributorName || user.displayName || ''}
                      onChange={(e) => setContributorName(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Submission Type *</label>
                    <select
                      value={submissionType}
                      onChange={(e) => setSubmissionType(e.target.value as MemorySubmissionType)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    >
                      {SUBMISSION_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">Title of Record *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., 1968 Council Gathering at Olile Square, Ogbe-Ogume"
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Approximate Date / Era
                    </label>
                    <input
                      type="text"
                      value={dateCaptured}
                      onChange={(e) => setDateCaptured(e.target.value)}
                      placeholder="e.g., c. 1972 or November 2024"
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Village / Location in Ogume *
                    </label>
                    <select
                      value={locationVillage}
                      onChange={(e) => setLocationVillage(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    >
                      <option value="Ogbe-Ogume">Ogbe-Ogume</option>
                      <option value="Ogbagu">Ogbagu</option>
                      <option value="Ogbe-Ole">Ogbe-Ole</option>
                      <option value="Utue">Utue</option>
                      <option value="Igbe">Igbe</option>
                      <option value="Obodo-Ugwa">Obodo-Ugwa</option>
                      <option value="Umuchime">Umuchime</option>
                      <option value="All Seven Villages">All Seven Villages / General Ogume</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    Full Description, People Pictured & Historical Context *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Share names, context, lineage notes, or song translations..."
                    className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Upload Photograph / Scan (Auto-compressed)
                    </label>
                    <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FBF9F5]/85 border border-black/15 text-xs cursor-pointer hover:border-[#5B3212]">
                      <Upload className="w-4 h-4 text-[#5B3212]" />
                      <span>{mediaDataUrl ? 'Image Attached (Ready)' : 'Select Image File'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => void handleFileUpload(e)}
                        className="sr-only"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Or Authorized Video / Audio Link (Optional)
                    </label>
                    <input
                      type="url"
                      value={externalMediaUrl}
                      onChange={(e) => setExternalMediaUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-[#FBF9F5]/68 border border-black/10 p-4 space-y-3">
                  <label className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={permissionGranted}
                      onChange={(e) => setPermissionGranted(e.target.checked)}
                      className="mt-0.5 accent-[#153827]"
                    />
                    <span>{permissionStatement}</span>
                  </label>
                  <input
                    type="text"
                    value={permissionStatement}
                    onChange={(e) => setPermissionStatement(e.target.value)}
                    aria-label="Permission record statement"
                    className="w-full px-3 py-1.5 text-xs rounded-lg bg-[#FBF9F5]/85 border border-black/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#153827] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Submitting to Archive...' : 'Submit Memory for Verification'}
                </button>
              </form>
            )}
          </div>
        )}

        {tab === 'mine' && user && (
          <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 space-y-6">
            <h2 className="font-serif text-3xl font-medium">
              My Contributed Records ({mySubmissions.length})
            </h2>
            {mySubmissions.length === 0 ? (
              <p className="text-sm text-[#121210]/85">
                You have not submitted any memories yet. Switch to “Submit a Memory” to contribute.
              </p>
            ) : (
              <div className="space-y-4">
                {mySubmissions.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-xl border border-black/10 bg-[#FBF9F5]/46 p-6 flex flex-wrap items-start justify-between gap-4"
                  >
                    <div className="space-y-2 max-w-2xl">
                      <p className="font-mono text-xs text-[#5B3212]">
                        Approval: {m.approvalStatus} · Verification:{' '}
                        {m.verificationStatus.replace(/_/g, ' ')}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold">{m.title}</h3>
                      <p className="text-sm text-[#121210]/85">{m.description}</p>
                      {m.correctionRequested && (
                        <p className="text-xs text-[#5B3212] inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Correction request pending editorial review.</span>
                        </p>
                      )}
                      {m.removalRequested && (
                        <p className="text-xs text-red-900 inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Removal request pending editorial processing.</span>
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActionModal({ id: m.id, title: m.title, action: 'correction' })
                        }
                        className="px-3 py-1.5 rounded-lg border border-black/20 text-xs inline-flex items-center gap-1 hover:border-[#121210] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Request Correction</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActionModal({ id: m.id, title: m.title, action: 'removal' })
                        }
                        className="px-3 py-1.5 rounded-lg border border-red-900/30 text-red-900 text-xs inline-flex items-center gap-1 hover:bg-red-900/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Request Removal</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {actionModal && (
        <div
          className="fixed inset-0 z-50 bg-[#121210]/80 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={(e) => void handleRequestAction(e)}
            className="rounded-2xl bg-[#FBF9F5]/95 backdrop-blur-xl max-w-md w-full p-6 border border-white/45 space-y-4 shadow-2xl"
          >
            <h3 className="font-serif text-2xl font-semibold">
              {actionModal.action === 'correction' ? 'Request Correction' : 'Request Removal'}
            </h3>
            <p className="text-xs text-[#121210]/80">Record: {actionModal.title}</p>
            <textarea
              rows={4}
              required
              value={actionNote}
              onChange={(e) => setActionNote(e.target.value)}
              placeholder="Explain the requested correction or reason for removal..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-black/15 bg-white"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActionModal(null)}
                className="px-4 py-2 rounded-lg border border-black/15 text-xs cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold cursor-pointer"
              >
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="max-w-[1320px] mx-auto px-5 md:px-10 pt-14 flex justify-end">
        <button
          type="button"
          onClick={() => onNavigate('/archives')}
          className="px-4 py-2.5 rounded-xl bg-[#FBF9F5]/58 backdrop-blur-md border border-white/45 text-xs font-semibold text-[#153827] hover:underline cursor-pointer"
        >
          Browse Approved Digital Museum Archives →
        </button>
      </div>
    </div>
  );
};
