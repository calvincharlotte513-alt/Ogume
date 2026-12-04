import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  DEFAULT_SITE_CONFIG,
  INITIAL_ARTICLES,
  INITIAL_DOCUMENTARIES,
  INITIAL_EXHIBITS,
  INITIAL_FESTIVALS,
  INITIAL_MEMORY_SUBMISSIONS,
  INITIAL_VILLAGES,
} from '../data/ogumeData';
import { db } from '../lib/firebase';
import { OperationType, handleFirestoreError } from '../lib/firestore-helpers';
import {
  ContactInquiry,
  DocumentaryItem,
  FestivalEvent,
  HeritageArticle,
  MemorySubmission,
  MuseumExhibit,
  SiteConfig,
  VillageProfile,
} from '../types/heritage';
import { useAuth } from './AuthContext';

interface HeritageDataContextValue {
  villages: VillageProfile[];
  articles: HeritageArticle[];
  exhibits: MuseumExhibit[];
  documentaries: DocumentaryItem[];
  festivals: FestivalEvent[];
  memorySubmissions: MemorySubmission[];
  inquiries: ContactInquiry[];
  siteConfig: SiteConfig;
  loading: boolean;
  refreshAll: () => Promise<void>;
  updateVillage: (village: VillageProfile) => Promise<void>;
  saveArticle: (article: Omit<HeritageArticle, 'id'> & { id?: string }) => Promise<void>;
  deleteArticle: (id: string) => Promise<void>;
  saveExhibit: (exhibit: Omit<MuseumExhibit, 'id'> & { id?: string }) => Promise<void>;
  deleteExhibit: (id: string) => Promise<void>;
  saveDocumentary: (docItem: Omit<DocumentaryItem, 'id'> & { id?: string }) => Promise<void>;
  deleteDocumentary: (id: string) => Promise<void>;
  saveFestival: (event: Omit<FestivalEvent, 'id'> & { id?: string }) => Promise<void>;
  deleteFestival: (id: string) => Promise<void>;
  submitMemory: (
    payload: Omit<
      MemorySubmission,
      | 'id'
      | 'submitterUid'
      | 'approvalStatus'
      | 'verificationStatus'
      | 'correctionRequested'
      | 'removalRequested'
    >,
  ) => Promise<void>;
  requestMemoryAction: (
    id: string,
    action: 'correction' | 'removal',
    note: string,
  ) => Promise<void>;
  reviewMemorySubmission: (
    id: string,
    updates: {
      approvalStatus: MemorySubmission['approvalStatus'];
      verificationStatus: MemorySubmission['verificationStatus'];
      editorialNote?: string;
      correctionRequested?: boolean;
      removalRequested?: boolean;
    },
  ) => Promise<void>;
  deleteMemorySubmission: (id: string) => Promise<void>;
  saveSiteConfig: (config: SiteConfig) => Promise<void>;
  submitInquiry: (
    payload: Omit<ContactInquiry, 'id' | 'senderUid' | 'status'>,
  ) => Promise<void>;
  updateInquiryStatus: (id: string, status: ContactInquiry['status']) => Promise<void>;
}

const HeritageDataContext = createContext<HeritageDataContextValue | null>(null);

function makeId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export const HeritageDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, authReady, isEditorialStaff, isApprovedContributor } = useAuth();

  const [villages, setVillages] = useState<VillageProfile[]>(INITIAL_VILLAGES);
  const [articles, setArticles] = useState<HeritageArticle[]>(INITIAL_ARTICLES);
  const [exhibits, setExhibits] = useState<MuseumExhibit[]>(INITIAL_EXHIBITS);
  const [documentaries, setDocumentaries] = useState<DocumentaryItem[]>(INITIAL_DOCUMENTARIES);
  const [festivals, setFestivals] = useState<FestivalEvent[]>(INITIAL_FESTIVALS);
  const [memorySubmissions, setMemorySubmissions] = useState<MemorySubmission[]>(
    INITIAL_MEMORY_SUBMISSIONS,
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [loading, setLoading] = useState(true);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    try {
      // 1. Site Config
      try {
        const cfgSnap = await getDoc(doc(db, 'site_config', 'main'));
        if (cfgSnap.exists()) {
          const data = cfgSnap.data() as Partial<SiteConfig>;
          setSiteConfig({ ...DEFAULT_SITE_CONFIG, ...data });
        }
      } catch {
        // Fallback to default config
      }

      // 2. Villages (merge live CMS edits over base catalog)
      try {
        const vSnap = await getDocs(query(collection(db, 'villages'), limit(20)));
        if (!vSnap.empty) {
          const cloudMap = new Map<string, Partial<VillageProfile>>();
          vSnap.docs.forEach((d) => cloudMap.set(d.id, d.data() as Partial<VillageProfile>));
          setVillages(
            INITIAL_VILLAGES.map((base) => ({
              ...base,
              ...(cloudMap.get(base.id) || {}),
            })),
          );
        }
      } catch {
        // Keep base villages
      }

      // 3. Articles
      try {
        const artQuery = isEditorialStaff
          ? query(collection(db, 'articles'), limit(100))
          : query(collection(db, 'articles'), where('status', '==', 'published'), limit(100));
        const aSnap = await getDocs(artQuery);
        if (!aSnap.empty) {
          const cloudArticles = aSnap.docs.map((d) => ({
            ...(d.data() as Omit<HeritageArticle, 'id'>),
            id: d.id,
            publishedDate: (d.data().publishedDate as string) || '2026',
          }));
          const merged = [
            ...cloudArticles,
            ...INITIAL_ARTICLES.filter((b) => !cloudArticles.some((c) => c.id === b.id)),
          ];
          setArticles(merged);
        }
      } catch {
        // Keep initial articles
      }

      // 4. Museum Exhibits
      try {
        const exQuery = isEditorialStaff
          ? query(collection(db, 'museum_exhibits'), limit(100))
          : query(
              collection(db, 'museum_exhibits'),
              where('status', '==', 'published'),
              limit(100),
            );
        const eSnap = await getDocs(exQuery);
        if (!eSnap.empty) {
          const cloudExhibits = eSnap.docs.map((d) => ({
            ...(d.data() as Omit<MuseumExhibit, 'id'>),
            id: d.id,
          }));
          setExhibits([
            ...cloudExhibits,
            ...INITIAL_EXHIBITS.filter((b) => !cloudExhibits.some((c) => c.id === b.id)),
          ]);
        }
      } catch {
        // Keep initial exhibits
      }

      // 5. Documentaries
      try {
        const docQuery = isEditorialStaff
          ? query(collection(db, 'documentaries'), limit(50))
          : query(
              collection(db, 'documentaries'),
              where('status', '==', 'published'),
              limit(50),
            );
        const dSnap = await getDocs(docQuery);
        if (!dSnap.empty) {
          const cloudDocs = dSnap.docs.map((d) => ({
            ...(d.data() as Omit<DocumentaryItem, 'id'>),
            id: d.id,
          }));
          setDocumentaries([
            ...cloudDocs,
            ...INITIAL_DOCUMENTARIES.filter((b) => !cloudDocs.some((c) => c.id === b.id)),
          ]);
        }
      } catch {
        // Keep initial documentaries
      }

      // 6. Festivals
      try {
        const festQuery = isEditorialStaff
          ? query(collection(db, 'festivals_events'), limit(50))
          : query(
              collection(db, 'festivals_events'),
              where('status', '==', 'published'),
              limit(50),
            );
        const fSnap = await getDocs(festQuery);
        if (!fSnap.empty) {
          const cloudFest = fSnap.docs.map((d) => ({
            ...(d.data() as Omit<FestivalEvent, 'id'>),
            id: d.id,
          }));
          setFestivals([
            ...cloudFest,
            ...INITIAL_FESTIVALS.filter((b) => !cloudFest.some((c) => c.id === b.id)),
          ]);
        }
      } catch {
        // Keep initial festivals
      }

      // 7. Memory Submissions (public approved + user's own + editorial queue)
      try {
        const approvedSnap = await getDocs(
          query(
            collection(db, 'memory_submissions'),
            where('approvalStatus', '==', 'approved'),
            limit(100),
          ),
        );
        const map = new Map<string, MemorySubmission>();
        approvedSnap.docs.forEach((d) => {
          map.set(d.id, { ...(d.data() as Omit<MemorySubmission, 'id'>), id: d.id });
        });

        if (user && !isEditorialStaff) {
          const mySnap = await getDocs(
            query(
              collection(db, 'memory_submissions'),
              where('submitterUid', '==', user.uid),
              limit(50),
            ),
          );
          mySnap.docs.forEach((d) => {
            map.set(d.id, { ...(d.data() as Omit<MemorySubmission, 'id'>), id: d.id });
          });
        }

        if (isEditorialStaff) {
          const allSnap = await getDocs(query(collection(db, 'memory_submissions'), limit(150)));
          allSnap.docs.forEach((d) => {
            map.set(d.id, { ...(d.data() as Omit<MemorySubmission, 'id'>), id: d.id });
          });
        }

        const cloudList = Array.from(map.values());
        setMemorySubmissions([
          ...cloudList,
          ...INITIAL_MEMORY_SUBMISSIONS.filter((b) => !cloudList.some((c) => c.id === b.id)),
        ]);
      } catch {
        // Keep initial sample memory records
      }

      // 8. Contact Inquiries (Staff or Sender)
      if (user) {
        try {
          const inqQuery = isEditorialStaff
            ? query(collection(db, 'contact_inquiries'), limit(100))
            : query(
                collection(db, 'contact_inquiries'),
                where('senderUid', '==', user.uid),
                limit(30),
              );
          const iSnap = await getDocs(inqQuery);
          setInquiries(
            iSnap.docs.map((d) => ({
              ...(d.data() as Omit<ContactInquiry, 'id'>),
              id: d.id,
            })),
          );
        } catch {
          // Ignore if none
        }
      } else {
        setInquiries([]);
      }
    } finally {
      setLoading(false);
    }
  }, [user, isEditorialStaff]);

  useEffect(() => {
    if (authReady) {
      void refreshAll();
    }
  }, [authReady, refreshAll]);

  const updateVillage = async (village: VillageProfile) => {
    if (!user) return;
    const path = `villages/${village.id}`;
    try {
      await setDoc(doc(db, 'villages', village.id), {
        slug: village.slug,
        name: village.name,
        historicalBackground: village.historicalBackground,
        lineageInfo: village.lineageInfo,
        traditionalInstitutions: village.traditionalInstitutions,
        culturalPractices: village.culturalPractices,
        notablePersonalities: village.notablePersonalities,
        landmarks: village.landmarks,
        verificationStatus: village.verificationStatus,
        sourceCitations: village.sourceCitations,
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveArticle = async (article: Omit<HeritageArticle, 'id'> & { id?: string }) => {
    if (!user) return;
    const id = article.id || makeId('art');
    const path = `articles/${id}`;
    const existing = articles.find((a) => a.id === id);
    const existsInCloud = Boolean(article.id) && (await getDoc(doc(db, 'articles', id))).exists();
    try {
      if (existsInCloud) {
        await updateDoc(doc(db, 'articles', id), {
          slug: article.slug,
          title: article.title,
          category: article.category,
          pageTarget: article.pageTarget || 'history',
          summary: article.summary,
          body: article.body,
          epistemicClassification: article.epistemicClassification,
          citations: article.citations || '',
          authorName: article.authorName,
          status: article.status,
          ...(article.imageUrl ? { imageUrl: article.imageUrl } : {}),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'articles', id), {
          slug: article.slug,
          title: article.title,
          category: article.category,
          pageTarget: article.pageTarget || 'history',
          summary: article.summary,
          body: article.body,
          epistemicClassification: article.epistemicClassification,
          citations: article.citations || '',
          authorName: article.authorName,
          status: article.status,
          ...(article.imageUrl ? { imageUrl: article.imageUrl } : {}),
          createdByUid: existing ? user.uid : user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteArticle = async (id: string) => {
    const path = `articles/${id}`;
    try {
      await deleteDoc(doc(db, 'articles', id));
      setArticles((prev) => prev.filter((a) => a.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveExhibit = async (exhibit: Omit<MuseumExhibit, 'id'> & { id?: string }) => {
    if (!user) return;
    const id = exhibit.id || makeId('exh');
    const path = `museum_exhibits/${id}`;
    const existsInCloud =
      Boolean(exhibit.id) && (await getDoc(doc(db, 'museum_exhibits', id))).exists();
    try {
      const payload = {
        accessionNumber: exhibit.accessionNumber,
        title: exhibit.title,
        category: exhibit.category,
        period: exhibit.period || '',
        village: exhibit.village || 'Ogume',
        description: exhibit.description,
        provenance: exhibit.provenance || '',
        medium: exhibit.medium || '',
        source: exhibit.source || '',
        creator: exhibit.creator || '',
        originalUrl: exhibit.originalUrl || '',
        dateRecorded: exhibit.dateRecorded || '',
        location: exhibit.location || 'Ogume, Delta State',
        copyrightStatus: exhibit.copyrightStatus,
        permissionStatus: exhibit.permissionStatus,
        verificationStatus: exhibit.verificationStatus,
        imageUrl: exhibit.imageUrl || '',
        isPlaceholder: Boolean(exhibit.isPlaceholder),
        status: exhibit.status,
        updatedAt: serverTimestamp(),
      };
      if (existsInCloud) {
        await updateDoc(doc(db, 'museum_exhibits', id), payload);
      } else {
        await setDoc(doc(db, 'museum_exhibits', id), {
          ...payload,
          createdByUid: user.uid,
          createdAt: serverTimestamp(),
        });
      }
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteExhibit = async (id: string) => {
    const path = `museum_exhibits/${id}`;
    try {
      await deleteDoc(doc(db, 'museum_exhibits', id));
      setExhibits((prev) => prev.filter((e) => e.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveDocumentary = async (docItem: Omit<DocumentaryItem, 'id'> & { id?: string }) => {
    if (!user) return;
    const id = docItem.id || makeId('doc');
    const path = `documentaries/${id}`;
    const existsInCloud =
      Boolean(docItem.id) && (await getDoc(doc(db, 'documentaries', id))).exists();
    try {
      const payload = {
        title: docItem.title,
        collectionName: docItem.collectionName,
        duration: docItem.duration || '',
        year: docItem.year || '2026',
        village: docItem.village || 'Ogume',
        sourceType: docItem.sourceType,
        videoUrl: docItem.videoUrl || '',
        thumbnailUrl: docItem.thumbnailUrl || '',
        description: docItem.description,
        subtitlesSummary: docItem.subtitlesSummary || '',
        speakerOrDirector: docItem.speakerOrDirector || '',
        permissionStatus: docItem.permissionStatus,
        status: docItem.status,
        updatedAt: serverTimestamp(),
      };
      if (existsInCloud) {
        await updateDoc(doc(db, 'documentaries', id), payload);
      } else {
        await setDoc(doc(db, 'documentaries', id), {
          ...payload,
          createdByUid: user.uid,
          createdAt: serverTimestamp(),
        });
      }
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteDocumentary = async (id: string) => {
    const path = `documentaries/${id}`;
    try {
      await deleteDoc(doc(db, 'documentaries', id));
      setDocumentaries((prev) => prev.filter((d) => d.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveFestival = async (event: Omit<FestivalEvent, 'id'> & { id?: string }) => {
    if (!user) return;
    const id = event.id || makeId('fest');
    const path = `festivals_events/${id}`;
    try {
      await setDoc(doc(db, 'festivals_events', id), {
        title: event.title,
        festivalType: event.festivalType,
        monthIndex: Number(event.monthIndex) || 8,
        dateLabel: event.dateLabel,
        village: event.village,
        description: event.description,
        significance: event.significance || '',
        isSacredRestricted: Boolean(event.isSacredRestricted),
        status: event.status,
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const deleteFestival = async (id: string) => {
    const path = `festivals_events/${id}`;
    try {
      await deleteDoc(doc(db, 'festivals_events', id));
      setFestivals((prev) => prev.filter((f) => f.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const submitMemory = async (
    payload: Omit<
      MemorySubmission,
      | 'id'
      | 'submitterUid'
      | 'approvalStatus'
      | 'verificationStatus'
      | 'correctionRequested'
      | 'removalRequested'
    >,
  ) => {
    if (!user) return;
    const id = makeId('mem');
    const path = `memory_submissions/${id}`;
    try {
      await setDoc(doc(db, 'memory_submissions', id), {
        submitterUid: user.uid,
        contributorName: payload.contributorName,
        submissionType: payload.submissionType,
        title: payload.title,
        dateCaptured: payload.dateCaptured || 'Date Unspecified',
        locationVillage: payload.locationVillage,
        description: payload.description,
        permissionGranted: true,
        permissionStatement:
          payload.permissionStatement ||
          'Contributor affirms authority and grants archival publication permission.',
        ...(payload.mediaDataUrl ? { mediaDataUrl: payload.mediaDataUrl } : {}),
        ...(payload.externalMediaUrl ? { externalMediaUrl: payload.externalMediaUrl } : {}),
        approvalStatus: isApprovedContributor ? 'approved' : 'pending',
        verificationStatus: 'awaiting_historian_review',
        correctionRequested: false,
        removalRequested: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const requestMemoryAction = async (
    id: string,
    action: 'correction' | 'removal',
    note: string,
  ) => {
    const path = `memory_submissions/${id}`;
    try {
      await updateDoc(doc(db, 'memory_submissions', id), {
        correctionRequested: action === 'correction',
        removalRequested: action === 'removal',
        correctionNote: note.slice(0, 1000),
        updatedAt: serverTimestamp(),
      });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const reviewMemorySubmission = async (
    id: string,
    updates: {
      approvalStatus: MemorySubmission['approvalStatus'];
      verificationStatus: MemorySubmission['verificationStatus'];
      editorialNote?: string;
      correctionRequested?: boolean;
      removalRequested?: boolean;
    },
  ) => {
    if (!user) return;
    const path = `memory_submissions/${id}`;
    try {
      await updateDoc(doc(db, 'memory_submissions', id), {
        approvalStatus: updates.approvalStatus,
        verificationStatus: updates.verificationStatus,
        ...(updates.editorialNote !== undefined ? { editorialNote: updates.editorialNote } : {}),
        ...(updates.correctionRequested !== undefined
          ? { correctionRequested: updates.correctionRequested }
          : {}),
        ...(updates.removalRequested !== undefined
          ? { removalRequested: updates.removalRequested }
          : {}),
        reviewedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const deleteMemorySubmission = async (id: string) => {
    const path = `memory_submissions/${id}`;
    try {
      await deleteDoc(doc(db, 'memory_submissions', id));
      setMemorySubmissions((prev) => prev.filter((m) => m.id !== id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const saveSiteConfig = async (config: SiteConfig) => {
    if (!user) return;
    const path = 'site_config/main';
    try {
      await setDoc(doc(db, 'site_config', 'main'), {
        heroTitle: config.heroTitle,
        heroSubtitle: config.heroSubtitle,
        heroTagline: config.heroTagline,
        seoTitle: config.seoTitle,
        seoDescription: config.seoDescription,
        seoKeywords: config.seoKeywords,
        announcementBanner: config.announcementBanner,
        navOrder: config.navOrder,
        updatedByUid: user.uid,
        updatedAt: serverTimestamp(),
      });
      setSiteConfig(config);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const submitInquiry = async (
    payload: Omit<ContactInquiry, 'id' | 'senderUid' | 'status'>,
  ) => {
    if (!user) return;
    const id = makeId('inq');
    const path = `contact_inquiries/${id}`;
    try {
      await setDoc(doc(db, 'contact_inquiries', id), {
        senderUid: user.uid,
        senderName: payload.senderName,
        topic: payload.topic,
        ...(payload.villageFocus ? { villageFocus: payload.villageFocus } : {}),
        message: payload.message,
        status: 'new',
        createdAt: serverTimestamp(),
      });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const updateInquiryStatus = async (id: string, status: ContactInquiry['status']) => {
    const path = `contact_inquiries/${id}`;
    try {
      await updateDoc(doc(db, 'contact_inquiries', id), { status });
      await refreshAll();
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return (
    <HeritageDataContext.Provider
      value={{
        villages,
        articles,
        exhibits,
        documentaries,
        festivals,
        memorySubmissions,
        inquiries,
        siteConfig,
        loading,
        refreshAll,
        updateVillage,
        saveArticle,
        deleteArticle,
        saveExhibit,
        deleteExhibit,
        saveDocumentary,
        deleteDocumentary,
        saveFestival,
        deleteFestival,
        submitMemory,
        requestMemoryAction,
        reviewMemorySubmission,
        deleteMemorySubmission,
        saveSiteConfig,
        submitInquiry,
        updateInquiryStatus,
      }}
    >
      {children}
    </HeritageDataContext.Provider>
  );
};

export function useHeritageData(): HeritageDataContextValue {
  const ctx = useContext(HeritageDataContext);
  if (!ctx) throw new Error('useHeritageData must be used inside HeritageDataProvider');
  return ctx;
}
