export type UserRole = 'super_admin' | 'editor' | 'historian' | 'contributor' | 'member';

export type EpistemicClassification =
  | 'documented_history'
  | 'oral_tradition'
  | 'community_account'
  | 'contemporary_interpretation';

export type VerificationStatus =
  | 'verified_community_record'
  | 'oral_tradition_pending_review'
  | 'requires_elder_verification';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  role: UserRole;
  villageAffiliation?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface VillageProfile {
  id: string;
  slug: string;
  name: string;
  quarterOrder: number;
  coordinates: {
    lat: number;
    lng: number;
    mapX: number;
    mapY: number;
  };
  summary: string;
  historicalBackground: string;
  lineageInfo: string;
  traditionalInstitutions: string;
  culturalPractices: string;
  notablePersonalities: string;
  landmarks: string;
  verificationStatus: VerificationStatus;
  sourceCitations: string;
  imageUrl?: string;
}

export interface HeritageArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  pageTarget: string;
  summary: string;
  body: string;
  epistemicClassification: EpistemicClassification;
  citations: string;
  authorName: string;
  publishedDate: string;
  status: 'draft' | 'published';
  imageUrl?: string;
}

export interface MuseumExhibit {
  id: string;
  accessionNumber: string;
  title: string;
  category:
    | 'Historical Photographs'
    | 'Traditional Regalia'
    | 'Historical Documents'
    | 'Ancestral Stories'
    | 'Musical Instruments'
    | 'Festival Recordings'
    | 'Masquerade Heritage'
    | 'Family Histories'
    | 'Community Landmarks'
    | 'Historical Maps'
    | 'Elder Oral Interviews';
  period: string;
  village: string;
  description: string;
  provenance: string;
  medium: string;
  source: string;
  creator: string;
  originalUrl: string;
  dateRecorded: string;
  location: string;
  copyrightStatus:
    | 'community_authorized'
    | 'public_domain'
    | 'licensed_research'
    | 'commission_illustration'
    | 'pending_clearance';
  permissionStatus:
    | 'cleared_for_publication'
    | 'awaiting_contributor_consent'
    | 'restricted_sacred';
  verificationStatus: 'verified' | 'flagged_for_replacement' | 'under_review';
  imageUrl: string;
  isPlaceholder: boolean;
  status: 'draft' | 'published';
  relatedExhibitIds?: string[];
}

export interface DocumentaryItem {
  id: string;
  title: string;
  collectionName:
    | 'Festival Chronicles'
    | 'Elder Testimonies'
    | 'Traditional Music & Ukele'
    | 'Leadership & Institutions'
    | 'Community Heritage';
  duration: string;
  year: string;
  village: string;
  sourceType: 'youtube' | 'direct' | 'archival_placeholder';
  videoUrl: string;
  thumbnailUrl: string;
  description: string;
  subtitlesSummary: string;
  speakerOrDirector: string;
  permissionStatus: 'cleared_for_publication' | 'awaiting_contributor_consent';
  status: 'draft' | 'published';
}

export interface FestivalEvent {
  id: string;
  title: string;
  festivalType: string;
  monthIndex: number;
  dateLabel: string;
  village: string;
  description: string;
  significance: string;
  isSacredRestricted: boolean;
  status: 'draft' | 'published';
}

export type MemorySubmissionType =
  | 'historical_photograph'
  | 'family_picture'
  | 'traditional_song'
  | 'cultural_video'
  | 'historical_document'
  | 'audio_recording'
  | 'elder_interview'
  | 'ancestral_story'
  | 'village_history'
  | 'disappearing_tradition';

export interface MemorySubmission {
  id: string;
  submitterUid: string;
  contributorName: string;
  submissionType: MemorySubmissionType;
  title: string;
  dateCaptured: string;
  locationVillage: string;
  description: string;
  permissionGranted: boolean;
  permissionStatement: string;
  mediaDataUrl?: string;
  externalMediaUrl?: string;
  approvalStatus: 'pending' | 'approved' | 'rejected' | 'removed';
  verificationStatus: 'awaiting_historian_review' | 'community_verified' | 'elder_endorsed';
  correctionRequested: boolean;
  removalRequested: boolean;
  correctionNote?: string;
  editorialNote?: string;
  createdAtLabel?: string;
}

export interface SiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroTagline: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  announcementBanner: string;
  navOrder: string;
}

export interface TimelineMilestone {
  id: string;
  eraLabel: string;
  yearRange: string;
  title: string;
  epistemicClassification: EpistemicClassification;
  summary: string;
  citation: string;
  villageLink?: string;
}

export interface UkwuaniPhrase {
  id: string;
  ukwuani: string;
  english: string;
  phonetic: string;
  category: 'Greetings' | 'Proverbs' | 'Kinship' | 'Ceremonial' | 'Everyday';
  culturalContext: string;
}

export interface TraditionalDish {
  id: string;
  name: string;
  ukwuaniName: string;
  category: 'Soups & Stews' | 'Staples' | 'Ceremonial Foods' | 'Indigenous Beverages';
  keyIngredients: string;
  culturalOccasion: string;
  preparationNotes: string;
  imageUrl?: string;
}

export interface NotablePerson {
  id: string;
  name: string;
  titleOrRole: string;
  village: string;
  era: string;
  domain: string;
  biography: string;
  verificationStatus: VerificationStatus;
}

export interface ContactInquiry {
  id: string;
  senderUid: string;
  senderName: string;
  topic: 'research_access' | 'heritage_contribution' | 'village_correction' | 'diaspora_network' | 'visit_ogume' | 'general';
  villageFocus?: string;
  message: string;
  status: 'new' | 'reviewed' | 'archived';
  createdAtLabel?: string;
}

export type PageRoute =
  | '/'
  | '/history'
  | '/origins'
  | '/villages'
  | `/villages/${string}`
  | '/culture'
  | '/nduku-festival'
  | '/ikenge-festival'
  | '/ukele-music'
  | '/dance-masquerades'
  | '/leadership'
  | '/people'
  | '/cuisine'
  | '/language'
  | '/gallery'
  | '/documentaries'
  | '/archives'
  | '/memory-project'
  | '/visit'
  | '/diaspora'
  | '/news'
  | '/contact'
  | '/admin';
