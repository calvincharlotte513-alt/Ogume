import {
  DocumentaryItem,
  FestivalEvent,
  HeritageArticle,
  MemorySubmission,
  MuseumExhibit,
  NotablePerson,
  SiteConfig,
  TimelineMilestone,
  TraditionalDish,
  UkwuaniPhrase,
  VillageProfile,
} from '../types/heritage';

export const GENERATED_ASSETS = {
  heroVideoUrl: 'https://res.cloudinary.com/frl7thhq/video/upload/v1796419713/a_Create_a_world_class.mp4',
  heroLandscape: '/src/assets/images/ogume_hero_landscape_1796415278084.jpg',
  ndukuRegalia: '/src/assets/images/nduku_harvest_regalia_1796415277582.jpg',
  ukeleInstruments: '/src/assets/images/ukele_traditional_instruments_1796415278996.jpg',
  ukwuaniCuisine: '/src/assets/images/ukwuani_cuisine_feast_1796415279296.jpg',
  palaceCourtyard: '/src/assets/images/ogume_palace_courtyard_1796415279767.jpg',
  archiveManuscript: '/src/assets/images/historical_archive_manuscript_1796415279457.jpg',
};

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  heroTitle: 'OGUME',
  heroSubtitle: 'Discover the history, traditions, culture and living heritage of an extraordinary African community.',
  heroTagline: 'A HERITAGE. A PEOPLE. AN ETERNAL STORY.',
  seoTitle: 'Ogume — The Living Heritage of a People | Delta State, Nigeria',
  seoDescription:
    'Explore the history, seven villages, Nduku and Ikenge festivals, Ukele music, digital museum, and living cultural archive of Ogume, Ndokwa West, Delta State.',
  seoKeywords:
    'History of Ogume, Ogume Delta State, Ogume culture, Nduku Festival, Ikenge Festival, Ukwuani heritage, Ogume traditional music, Ogume villages',
  announcementBanner:
    'The Ogume Digital Memory Project is open — elders, families, and diaspora members are invited to preserve verified histories and photographs.',
  navOrder: JSON.stringify([
    { label: 'History', path: '/history' },
    { label: 'Villages', path: '/villages' },
    { label: 'Culture', path: '/culture' },
    { label: 'Museum', path: '/archives' },
    { label: 'Memory Project', path: '/memory-project' },
  ]),
};

export const DIRECTORY_CHAPTERS = [
  {
    chapter: '01 / Origins & Territory',
    links: [
      { label: 'Home', path: '/' },
      { label: 'History of Ogume', path: '/history' },
      { label: 'Origins & Ancestral Heritage', path: '/origins' },
      { label: 'The Seven Villages', path: '/villages' },
      { label: 'Traditional Institutions & Leadership', path: '/leadership' },
    ],
  },
  {
    chapter: '02 / Living Traditions & Festivals',
    links: [
      { label: 'Culture & Traditions', path: '/culture' },
      { label: 'Nduku Festival', path: '/nduku-festival' },
      { label: 'Ikenge Festival', path: '/ikenge-festival' },
      { label: 'Ukele Music & Egu Ukele', path: '/ukele-music' },
      { label: 'Traditional Dance & Masquerades', path: '/dance-masquerades' },
    ],
  },
  {
    chapter: '03 / Society, Food & Language',
    links: [
      { label: 'Ogume People & Personalities', path: '/people' },
      { label: 'Traditional Food & Cuisine', path: '/cuisine' },
      { label: 'Ukwuani Language & Expressions', path: '/language' },
      { label: 'Community News & Events', path: '/news' },
      { label: 'Ogume Diaspora', path: '/diaspora' },
    ],
  },
  {
    chapter: '04 / Museum, Films & Participation',
    links: [
      { label: 'Heritage & Digital Archives', path: '/archives' },
      { label: 'Historical Gallery', path: '/gallery' },
      { label: 'Video Documentaries', path: '/documentaries' },
      { label: 'Ogume Digital Memory Project', path: '/memory-project' },
      { label: 'Visit Ogume', path: '/visit' },
      { label: 'Contact & Contribute', path: '/contact' },
    ],
  },
];

export const INITIAL_VILLAGES: VillageProfile[] = [
  {
    id: 'ogbe-ogume',
    slug: 'ogbe-ogume',
    name: 'Ogbe-Ogume',
    quarterOrder: 1,
    coordinates: { lat: 5.756, lng: 6.331, mapX: 48, mapY: 42 },
    summary: 'Central ancestral quarter hosting Olile (the traditional clan square), elder deliberations, and communal assemblies.',
    historicalBackground:
      'Ogbe-Ogume stands at the center of Ogume in Ndokwa West Local Government Area, Delta State (approximate town coordinates 5.7555° N, 6.3306° E; postal code 322103). Like neighboring Ukwuani communities remembered in the praise name “Ogume Idu,” its settlement grew through interconnected migration currents and covenant bonds rather than a single unverified founding date.',
    lineageInfo:
      'Extended family compounds (Idumu / Ogbe lineages) maintain shared kinship stewardship and praise histories. Specific compound genealogies are preserved by lineage heads and open for verified elder submission.',
    traditionalInstitutions:
      'Governed within the customary Ukwuani gerontocratic framework led by the Okpala-Uku (eldest male custodian of the ancestral staff) alongside the Onotu-Uku (executive community leader), council of elders (Ndichie / Ikpala), age grades (Otu), and women’s councils.',
    culturalPractices:
      'Hosts major clan gatherings at Olile (central community square), leads kola nut (Oji) hospitality blessings, and anchors both the Ikenge cycle and November Nduku homecoming.',
    notablePersonalities:
      'Custodians of custom, community educators, and civic leaders from Ogbe-Ogume are cataloged upon family and council verification in the Administrator Registry.',
    landmarks:
      'Olile central community square, Ogbe-Ogume Council Courtyard (Ogwa), and historic avenues linking toward Kwale (Utagba-Ogbe), Ndokwa West LGA headquarters.',
    verificationStatus: 'requires_elder_verification',
    sourceCitations: 'Ndokwa West LGA Gazetteer; Ukwuani Ethnographic Governance Literature; Open for Ogbe-Ogume Elders Verification.',
    imageUrl: GENERATED_ASSETS.palaceCourtyard,
  },
  {
    id: 'ogbagu',
    slug: 'ogbagu',
    name: 'Ogbagu',
    quarterOrder: 2,
    coordinates: { lat: 5.764, lng: 6.322, mapX: 28, mapY: 28 },
    summary: 'Northern quarter (also rendered Ogbagwu) celebrated for oral migration ties, palm-forest stewardship, and festival age grades.',
    historicalBackground:
      'Ogbagu (sometimes spelled Ogbagwu) is an integral quarter of Ogume in Ndokwa West LGA. Oral histories preserve distinct settlement memories—including historical migration links connected with lower Niger communities such as Aboh—within the fertile lowland plains linked to the Ase and Ethiope river basins.',
    lineageInfo:
      'Patrilineal family compounds organize land stewardship, mutual aid, and ancestral remembrance. Detailed lineage trees are maintained by compound heads and invited for verified archival entry.',
    traditionalInstitutions:
      'Council of elders under the quarter Okpala and Onotu structure, age-grade associations (Otu), and women’s market and cultural guilds.',
    culturalPractices:
      'Vibrant participation in November Nduku age-grade processions, Ikenge observances, traditional wrestling, and palm-harvesting cooperatives.',
    notablePersonalities:
      'Community elders, farmers, artisans, and diaspora professionals whose documented profiles may be submitted for historian review.',
    landmarks:
      'Ogbagu central square, historic farm corridors, and community gathering halls.',
    verificationStatus: 'requires_elder_verification',
    sourceCitations: 'Ogume Quarter Traditions Registry; Ndokwa Ethnographic Oral History Archive.',
    imageUrl: GENERATED_ASSETS.heroLandscape,
  },
  {
    id: 'ogbe-ole',
    slug: 'ogbe-ole',
    name: 'Ogbe-Ole',
    quarterOrder: 3,
    coordinates: { lat: 5.760, lng: 6.341, mapX: 69, mapY: 31 },
    summary: 'Eastern quarter (also associated in community records with Ogbole-Ogume) known for Egu Ukele percussion, oral poetry, and kinship solidarity.',
    historicalBackground:
      'Ogbe-Ole (rendered in regional registers alongside Ogbole-Ogume) forms a vital pillar of the Ogume confederation in Ndokwa West LGA. Its social memory preserves accounts of inter-quarter solidarity, territorial defense, and agrarian commerce across Ukwuani settlements.',
    lineageInfo:
      'Compound lineages preserve distinct praise names (efa-otutu) and family histories transmitted during naming, marriage, and funeral ceremonies.',
    traditionalInstitutions:
      'Guided by elder councils, Onotu executive coordinators, and organized youth and women assemblies.',
    culturalPractices:
      'Celebrated for heroic Egu Ukele percussion ensembles during Nduku and Ikenge processions, storytelling evenings, and customary arbitration.',
    notablePersonalities:
      'Master drummers, elder oral historians, and public servants recorded upon community verification.',
    landmarks:
      'Quarter ancestral hall, shaded kola groves, and communal market paths.',
    verificationStatus: 'oral_tradition_pending_review',
    sourceCitations: 'Oral testimony framework; Pending formal endorsement by quarter Council of Elders.',
    imageUrl: GENERATED_ASSETS.ukeleInstruments,
  },
  {
    id: 'utue',
    slug: 'utue',
    name: 'Utue',
    quarterOrder: 4,
    coordinates: { lat: 5.749, lng: 6.318, mapX: 22, mapY: 58 },
    summary: 'Western quarter (Utue-Ogume) rooted in fertile yam cultivation, craftwork, and enduring communal festivals.',
    historicalBackground:
      'Utue (also referred to as Utue-Ogume) stands among the core constituent quarters of Ogume. Positioned along fertile western agricultural tracts in Ndokwa West, its heritage intertwines yam and cassava farming with seasonal craftwork and regional trade.',
    lineageInfo:
      'Extended household clusters trace ancestry through recognized compound elders; official written family records are open for verified submission.',
    traditionalInstitutions:
      'Traditional authority vested in the Okpala council and Onotu civic coordinators, supported by age-grade custodians of public works and security.',
    culturalPractices:
      'Observes the annual November Nduku harvest homecoming, Ikenge seasonal rites, and customary dance ensembles.',
    notablePersonalities:
      'Civic builders, educators, and traditional leaders awaiting verified biographical dossiers.',
    landmarks:
      'Utue central gathering ground, fertile farmlands, and historic footpaths connecting toward Kwale (Utagba-Ogbe) and neighboring towns.',
    verificationStatus: 'requires_elder_verification',
    sourceCitations: 'Delta State Ndokwa West Community Gazetteer; Open for Utue Historical Verification.',
    imageUrl: GENERATED_ASSETS.ndukuRegalia,
  },
  {
    id: 'igbe',
    slug: 'igbe',
    name: 'Igbe',
    quarterOrder: 5,
    coordinates: { lat: 5.747, lng: 6.334, mapX: 52, mapY: 66 },
    summary: 'Southern-central quarter (Igbe-Ogume) rich in indigenous culinary heritage, oral rhetoric, and traditional hospitality.',
    historicalBackground:
      'Igbe (Igbe-Ogume) is recognized among the historic quarters of Ogume. Across generations, its households have contributed significantly to the culinary, musical, and civic continuity of the wider Ogume clan.',
    lineageInfo:
      'Lineage identities are anchored in ancestral family compounds and shared maternal and paternal ties across Ogume.',
    traditionalInstitutions:
      'Elders council, customary dispute-resolution assemblies, and women’s socio-cultural cooperatives.',
    culturalPractices:
      'Preserves Ukwuani culinary artistry, proverb-rich rhetoric, and ceremonial hospitality during Nduku and Ikenge celebrations.',
    notablePersonalities:
      'Women leaders, culinary custodians, scholars, and community elders.',
    landmarks:
      'Igbe village square, traditional earthen architectural remnants, and palm-oil heritage sites.',
    verificationStatus: 'requires_elder_verification',
    sourceCitations: 'Ukwuani Ethnographic Survey Notes; Community Oral Tradition Index.',
    imageUrl: GENERATED_ASSETS.ukwuaniCuisine,
  },
  {
    id: 'obodo-ugwa',
    slug: 'obodo-ugwa',
    name: 'Obodo-Ugwa',
    quarterOrder: 6,
    coordinates: { lat: 5.752, lng: 6.346, mapX: 78, mapY: 56 },
    summary: 'Southeastern quarter (also spelled Obodugwa) noted for trade corridors, scholarship, and heritage preservation.',
    historicalBackground:
      'Obodo-Ugwa (often written Obodugwa) occupies the southeastern flank of Ogume in Ndokwa West LGA. Historically positioned along pathways linking interior farming settlements with wider Delta commerce, it has maintained strong communal ties.',
    lineageInfo:
      'Ancestral lineages uphold stewardship of family lands and ceremonial obligations during clan-wide assemblies at Olile.',
    traditionalInstitutions:
      'Led by elder custodians and age-grade stewards in harmony with Ogume’s overarching customary council and modern development associations.',
    culturalPractices:
      'Observes Nduku and Ikenge calendars, Ukele song traditions, and communal thanksgiving rites.',
    notablePersonalities:
      'Educators, diaspora organizers, and traditional elders recorded upon family verification.',
    landmarks:
      'Obodo-Ugwa central meeting hall and eastern community roads.',
    verificationStatus: 'requires_elder_verification',
    sourceCitations: 'Ndokwa West Spatial Registry; Open for Obodo-Ugwa Elder Verification.',
    imageUrl: GENERATED_ASSETS.archiveManuscript,
  },
  {
    id: 'umuchime',
    slug: 'umuchime',
    name: 'Umuchime',
    quarterOrder: 7,
    coordinates: { lat: 5.741, lng: 6.327, mapX: 40, mapY: 82 },
    summary: 'Southernmost quarter honoring deep ancestral lineages, masquerade artistry, and global diaspora connectivity.',
    historicalBackground:
      'Umuchime completes the recognized seven-quarter confederation of Ogume. Its oral history emphasizes covenant unity with sister quarters, steadfast stewardship of communal customs, and active engagement from home residents and diaspora descendants.',
    lineageInfo:
      'Compound lineages preserve ancestral names, praise chants, and historical migration accounts transmitted by elders.',
    traditionalInstitutions:
      'Customary elders assembly, age-grade fellowships (Otu), and diaspora development unions.',
    culturalPractices:
      'Sustains seasonal masquerade performances, ceremonial percussion, and Nduku hospitality.',
    notablePersonalities:
      'Traditional custodians, diaspora mentors, and community historians.',
    landmarks:
      'Umuchime village square, ancestral gathering grounds, and southern agricultural belt.',
    verificationStatus: 'requires_elder_verification',
    sourceCitations: 'Ogume Quarter Registry; Community Oral History Archive.',
    imageUrl: GENERATED_ASSETS.palaceCourtyard,
  },
];

export const INITIAL_TIMELINE: TimelineMilestone[] = [
  {
    id: 'tl-1',
    eraLabel: 'Multi-Wave Settlement',
    yearRange: 'Pre-18th Century (Oral Tradition)',
    title: 'Convergence of Lineages & Formation of the Seven Quarters',
    epistemicClassification: 'oral_tradition',
    summary:
      'Oral histories preserved across Ndokwa West recount that Ogume grew through successive waves of migration—including remembered Benin (“Ogume Idu”) and lower Niger / Aboh connections—forming a confederation of quarters bound by covenant unity and Ukwuani speech.',
    citation: 'Oral traditions preserved by Ogume Elders Councils (open for comparative family citations).',
  },
  {
    id: 'tl-2',
    eraLabel: 'Customary Polity & Festivals',
    yearRange: '18th – 19th Century',
    title: 'Okpala-Uku & Onotu-Uku Governance, Egu Ukele & Sacred Calendars',
    epistemicClassification: 'documented_history',
    summary:
      'Across Ukwuani communities of the western Niger Delta, gerontocratic leadership anchored in the Okpala-Uku and executive Onotu-Uku—alongside age grades (Otu) and martial Egu Ukele traditions—organized civic defense, Olile gatherings, Ikenge rites, and Nduku thanksgiving.',
    citation: 'Regional Niger Delta & Ukwuani ethnographic studies; Ndokwa historical surveys.',
  },
  {
    id: 'tl-3',
    eraLabel: 'Colonial & Administrative Era',
    yearRange: '1900 – 1959',
    title: 'Integration into Kwale / Aboh Division & Early Education',
    epistemicClassification: 'documented_history',
    summary:
      'During the early-to-mid twentieth century, Ogume navigated British colonial administration within the Aboh / Kwale District while community-supported mission and primary schools expanded formal literacy alongside household oral transmission.',
    citation: 'Western / Mid-Western Provincial Administrative Archives; Community school histories.',
  },
  {
    id: 'tl-4',
    eraLabel: 'Post-Independence Growth',
    yearRange: '1960 – 1990',
    title: 'Expansion of Development Unions & Cultural Resilience',
    epistemicClassification: 'community_account',
    summary:
      'Following Nigerian independence, Ogume home and urban branches formed development associations supporting road corridors, civic halls, and the continuity of Egu Ukele music, Ikenge, and November Nduku homecoming celebrations.',
    citation: 'Ogume Community Development Union records and elder testimonies.',
  },
  {
    id: 'tl-5',
    eraLabel: 'Delta State & Global Diaspora',
    yearRange: '1991 – Present',
    title: 'Ndokwa West Civic Identity & The Digital Memory Era',
    epistemicClassification: 'contemporary_interpretation',
    summary:
      'With the creation of Delta State and Ndokwa West Local Government Area (headquartered at nearby Kwale) in 1991, Ogume citizens at home and abroad are collaborating to digitize elder testimonies, Ukwuani speech, and quarter histories.',
    citation: 'Ndokwa West LGA Administrative Record (Created 1991; Postal Sector 322103); Ogume Digital Memory Project.',
  },
];

export const INITIAL_EXHIBITS: MuseumExhibit[] = [
  {
    id: 'ex-1',
    accessionNumber: 'OGM-VIS-2026-001',
    title: 'Riverine Palm Avenue & Ancestral Approach of Ndokwa West',
    category: 'Community Landmarks',
    period: 'Contemporary Commissioned Study',
    village: 'Ogbe-Ogume',
    description:
      'A golden-hour landscape study depicting the red-earth avenues, towering oil palms, and calm tributary waterways characteristic of Ogume’s fertile ecology in Delta State.',
    provenance: 'Commissioned museum visual study created for the Ogume Digital Heritage Platform.',
    medium: 'Digital Archival Plate (Visual Study)',
    source: 'Ogume Digital Heritage Curatorial Commission',
    creator: 'Curatorial Visual Studio',
    originalUrl: '/archives',
    dateRecorded: '2026',
    location: 'Ogume, Ndokwa West LGA, Delta State',
    copyrightStatus: 'commission_illustration',
    permissionStatus: 'cleared_for_publication',
    verificationStatus: 'verified',
    imageUrl: GENERATED_ASSETS.heroLandscape,
    isPlaceholder: false,
    status: 'published',
    relatedExhibitIds: ['ex-2', 'ex-5'],
  },
  {
    id: 'ex-2',
    accessionNumber: 'OGM-REG-2026-002',
    title: 'Ceremonial White Handwoven Cloth, Coral Beads & Cast-Bronze Staff',
    category: 'Traditional Regalia',
    period: 'Customary Typology Study',
    village: 'Ogbe-Ogume',
    description:
      'Museum exhibition study illustrating the visual grammar of Ukwuani titled regalia: handwoven white ceremonial cloth symbolizing moral purity and peace, coral bead strands denoting elder rank, and cast-bronze leadership insignia.',
    provenance: 'Museum exhibition study; awaits specific family-authorized photographs of verified Ogume heirlooms.',
    medium: 'Exhibition Still Life Study',
    source: 'Ogume Digital Heritage Curatorial Commission',
    creator: 'Curatorial Visual Studio',
    originalUrl: '/archives',
    dateRecorded: '2026',
    location: 'Exhibition Gallery II',
    copyrightStatus: 'commission_illustration',
    permissionStatus: 'cleared_for_publication',
    verificationStatus: 'verified',
    imageUrl: GENERATED_ASSETS.ndukuRegalia,
    isPlaceholder: false,
    status: 'published',
    relatedExhibitIds: ['ex-1', 'ex-3'],
  },
  {
    id: 'ex-3',
    accessionNumber: 'OGM-MUS-2026-003',
    title: 'Ukele Percussion Typology: Slit Wooden Gong, Membrane Drums & Calabash Shakers',
    category: 'Musical Instruments',
    period: 'Living Tradition Study',
    village: 'Ogbe-Ole',
    description:
      'An organological study presenting the carved wooden slit gong, rope-tuned animal-hide drums, woven calabash rattles, and ceremonial metal bells that sustain Ukwuani rhythmic storytelling and Egu Ukele ensembles.',
    provenance: 'Commissioned curatorial study; ready to be paired with field photographs of Ogume ensemble instruments.',
    medium: 'Curatorial Studio Study',
    source: 'Ogume Digital Heritage Curatorial Commission',
    creator: 'Curatorial Visual Studio',
    originalUrl: '/ukele-music',
    dateRecorded: '2026',
    location: 'Musicology Wing',
    copyrightStatus: 'commission_illustration',
    permissionStatus: 'cleared_for_publication',
    verificationStatus: 'verified',
    imageUrl: GENERATED_ASSETS.ukeleInstruments,
    isPlaceholder: false,
    status: 'published',
    relatedExhibitIds: ['ex-2', 'ex-4'],
  },
  {
    id: 'ex-4',
    accessionNumber: 'OGM-CUL-2026-004',
    title: 'Ofe Akwu (Palm-Nut Feast) & Earthenware Culinary Heritage',
    category: 'Community Landmarks',
    period: 'Living Heritage Study',
    village: 'Igbe',
    description:
      'A documentary visual study honoring indigenous Ukwuani gastronomy: slow-simmered palm-fruit soup in blackened clay pots alongside pounded yam, aromatic leaves, and smoked river fish.',
    provenance: 'Commissioned editorial culinary study.',
    medium: 'Editorial Documentary Plate',
    source: 'Ogume Digital Heritage Curatorial Commission',
    creator: 'Curatorial Visual Studio',
    originalUrl: '/cuisine',
    dateRecorded: '2026',
    location: 'Culinary Wing',
    copyrightStatus: 'commission_illustration',
    permissionStatus: 'cleared_for_publication',
    verificationStatus: 'verified',
    imageUrl: GENERATED_ASSETS.ukwuaniCuisine,
    isPlaceholder: false,
    status: 'published',
    relatedExhibitIds: ['ex-3', 'ex-5'],
  },
  {
    id: 'ex-5',
    accessionNumber: 'OGM-ARC-2026-005',
    title: 'Ancestral Council Courtyard (Ogwa) & Kola Tree Pavilion',
    category: 'Community Landmarks',
    period: 'Architectural Study',
    village: 'Umuchime',
    description:
      'Architectural study of traditional mud-wall and carved-timber council courtyards shaded by kola nut trees where elders convene for deliberation, dispute resolution, and blessing ceremonies.',
    provenance: 'Commissioned architectural visualization.',
    medium: 'Architectural Study Plate',
    source: 'Ogume Digital Heritage Curatorial Commission',
    creator: 'Curatorial Visual Studio',
    originalUrl: '/leadership',
    dateRecorded: '2026',
    location: 'Architecture Pavilion',
    copyrightStatus: 'commission_illustration',
    permissionStatus: 'cleared_for_publication',
    verificationStatus: 'verified',
    imageUrl: GENERATED_ASSETS.palaceCourtyard,
    isPlaceholder: false,
    status: 'published',
    relatedExhibitIds: ['ex-1', 'ex-6'],
  },
  {
    id: 'ex-6',
    accessionNumber: 'OGM-DOC-2026-006',
    title: 'Oral History Conservation Ledgers & Archival Field Notebooks',
    category: 'Historical Documents',
    period: 'Archival Methodology Study',
    village: 'Obodo-Ugwa',
    description:
      'Conservation study depicting community oral history volumes and ledger preservation protocols used to verify dates, compound testimonies, and archival provenance.',
    provenance: 'Commissioned archival conservation plate.',
    medium: 'Conservation Documentation Study',
    source: 'Ogume Digital Heritage Curatorial Commission',
    creator: 'Curatorial Visual Studio',
    originalUrl: '/memory-project',
    dateRecorded: '2026',
    location: 'Conservation Vault',
    copyrightStatus: 'commission_illustration',
    permissionStatus: 'cleared_for_publication',
    verificationStatus: 'verified',
    imageUrl: GENERATED_ASSETS.archiveManuscript,
    isPlaceholder: false,
    status: 'published',
    relatedExhibitIds: ['ex-5', 'ex-7'],
  },
  {
    id: 'ex-7',
    accessionNumber: 'OGM-PHO-SLOT-007',
    title: 'Mid-20th Century Ogume Community Gathering Photograph (Awaiting Verified Upload)',
    category: 'Historical Photographs',
    period: 'c. 1950 – 1975',
    village: 'Ogbe-Ogume',
    description:
      'Reserved archival slot for a verified historical photograph from an Ogume family album or local photographer depicting mid-twentieth-century civic, school, or festival life. No unverified external image has been substituted.',
    provenance: 'Flagged for Administrator & Community Replacement with signed contributor consent.',
    medium: 'Silver Gelatin Print / Family Album Scan',
    source: 'Awaiting Ogume Family or Community Archive Submission',
    creator: 'Unattributed — Pending Contributor Record',
    originalUrl: '',
    dateRecorded: 'Pending Verification',
    location: 'Ogume, Delta State',
    copyrightStatus: 'pending_clearance',
    permissionStatus: 'awaiting_contributor_consent',
    verificationStatus: 'flagged_for_replacement',
    imageUrl: '',
    isPlaceholder: true,
    status: 'published',
    relatedExhibitIds: ['ex-6'],
  },
  {
    id: 'ex-8',
    accessionNumber: 'OGM-MAP-SLOT-008',
    title: '1950s Kwale / Ndokwa Topographic Survey Sheet (Awaiting Public-Domain Scan)',
    category: 'Historical Maps',
    period: 'c. 1950s',
    village: 'Ogbagu',
    description:
      'Reserved cartographic archive slot for a verified colonial-era or post-independence Nigerian Federal Survey sheet showing Ogume and surrounding Ndokwa settlements.',
    provenance: 'Flagged for National Archives of Nigeria / Academic Map Library clearance.',
    medium: 'Lithographed Topographic Survey Map',
    source: 'Pending National Archives / University Cartographic Library Clearance',
    creator: 'Federal Surveys Nigeria (Archival Reference)',
    originalUrl: '',
    dateRecorded: 'Pending Verification',
    location: 'Ndokwa West / Kwale Sector',
    copyrightStatus: 'pending_clearance',
    permissionStatus: 'awaiting_contributor_consent',
    verificationStatus: 'flagged_for_replacement',
    imageUrl: '',
    isPlaceholder: true,
    status: 'published',
    relatedExhibitIds: ['ex-7'],
  },
];

export const INITIAL_DOCUMENTARIES: DocumentaryItem[] = [
  {
    id: 'doc-1',
    title: 'Voices of the Seven Quarters: Oral Histories of Ogume',
    collectionName: 'Elder Testimonies',
    duration: 'Archival Slot · 24:00 target',
    year: '2026 Program',
    village: 'Ogbe-Ogume',
    sourceType: 'archival_placeholder',
    videoUrl: '',
    thumbnailUrl: GENERATED_ASSETS.palaceCourtyard,
    description:
      'Curated documentary slot dedicated to recorded interviews with recognized elders from Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime. Administrators can attach an authorized YouTube documentary link or direct video recording once contributor release forms are signed.',
    subtitlesSummary:
      'Includes bilingual Ukwuani-to-English transcript framework covering ancestral migration narratives, clan unity, and advice for younger generations.',
    speakerOrDirector: 'Ogume Cultural Documentation Committee (Slot Open for Filmmaker Attribution)',
    permissionStatus: 'awaiting_contributor_consent',
    status: 'published',
  },
  {
    id: 'doc-2',
    title: 'Nduku & Ikenge: Rhythms of Harvest and Civic Renewal',
    collectionName: 'Festival Chronicles',
    duration: 'Archival Slot · 18:30 target',
    year: '2026 Program',
    village: 'Ogbagu',
    sourceType: 'archival_placeholder',
    videoUrl: '',
    thumbnailUrl: GENERATED_ASSETS.ndukuRegalia,
    description:
      'Dedicated screening slot for verified Nduku and Ikenge festival footage recorded inside Ogume. To uphold cultural authenticity, unrelated festival footage from other communities is strictly excluded until authorized Ogume recordings are uploaded.',
    subtitlesSummary:
      'Structured chapter markers for ceremonial opening, Okpala prayers, harvest processions, and age-grade dances.',
    speakerOrDirector: 'Community Videographers & Festival Committee',
    permissionStatus: 'awaiting_contributor_consent',
    status: 'published',
  },
  {
    id: 'doc-3',
    title: 'Egu Ukele: Heroic Rhythms, Martial Roots & Ukwuani Percussion',
    collectionName: 'Traditional Music & Ukele',
    duration: 'Archival Slot · 15:45 target',
    year: '2026 Program',
    village: 'Ogbe-Ole',
    sourceType: 'archival_placeholder',
    videoUrl: '',
    thumbnailUrl: GENERATED_ASSETS.ukeleInstruments,
    description:
      'Ethnomusicological documentary showcase examining Egu Ukele (“Ukele dance music”)—historically a high-energy martial/war-dance tradition native to Ogume that today anchors Ikenge and Nduku festivities with gongs, drums, and heroic chants.',
    subtitlesSummary:
      'Annotates lyric translations, drum-language phrases, and ceremonial occasions where Ukele ensembles perform.',
    speakerOrDirector: 'Ukwuani Music Preservation Initiative',
    permissionStatus: 'awaiting_contributor_consent',
    status: 'published',
  },
];

export const INITIAL_FESTIVALS: FestivalEvent[] = [
  {
    id: 'fest-1',
    title: 'Nduku Ogume Festival (Annual Homecoming & Cultural Thanksgiving)',
    festivalType: 'Major Clan Harvest & Homecoming Festival',
    monthIndex: 11,
    dateLabel: 'November (Mid-November Homecoming Anchor)',
    village: 'Olile Central Square & All Quarters',
    description:
      'An age-long homecoming unifying Ogume’s quarters at Olile. Age-grade groups parade in regalia, masquerades perform, Egu Ukele ensembles resonate, and families share harvest feasts ahead of the year-end season.',
    significance:
      'Reaffirms unity across all quarters of Ogume, gratitude for the year’s harvest, and joyful reunion between home residents and the global diaspora.',
    isSacredRestricted: false,
    status: 'published',
  },
  {
    id: 'fest-2',
    title: 'Ikenge (Ikenga) Festival',
    festivalType: 'Traditional Civic & Cultural Celebration',
    monthIndex: 8,
    dateLabel: 'Mid-Year / August – September Cycle (June–Sept Quarter Calendar)',
    village: 'Olile Square & Seven Quarters',
    description:
      'An annual warrior and civic-thanksgiving festival drawing indigenes home to Olile across several days of ancestral remembrance, traditional music, and quarter solidarity. Liturgical sequences remain under custodian oversight.',
    significance:
      'Marks agricultural transition and honors ancestral strength across Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime.',
    isSacredRestricted: true,
    status: 'published',
  },
  {
    id: 'fest-3',
    title: 'Ukele Music & Egu Ukele Cultural Assemblies',
    festivalType: 'Musical & Dance Heritage',
    monthIndex: 12,
    dateLabel: 'Dry Season & Year-End Gatherings (November – January)',
    village: 'Olile Square & Quarter Courtyards',
    description:
      'Public gatherings showcasing Egu Ukele heroic dance music, interlocking percussion ensembles, age-grade displays, and diaspora homecoming celebrations.',
    significance:
      'Transmits historical courage, moral poetry, and rhythmic mastery to youth and returning diaspora families.',
    isSacredRestricted: false,
    status: 'published',
  },
  {
    id: 'fest-4',
    title: 'Ogume Heritage & Oral History Documentation Forum',
    festivalType: 'Community Archive & Diaspora Convocation',
    monthIndex: 4,
    dateLabel: 'Spring / Easter Civic Assembly (April)',
    village: 'Ogbe-Ogume Council Hall & Hybrid Diaspora Broadcast',
    description:
      'Annual gathering uniting village historians, elders, educators, and diaspora chapters to verify lineage submissions and archive elder interviews.',
    significance:
      'Ensures rigorous historical accuracy and cross-generational knowledge preservation.',
    isSacredRestricted: false,
    status: 'published',
  },
];

export const INITIAL_ARTICLES: HeritageArticle[] = [
  {
    id: 'art-1',
    slug: 'geography-and-civic-identity-of-ogume',
    title: 'Ogume in Ndokwa West: Geography, Language, and the Seven Quarters',
    category: 'Documented History',
    pageTarget: 'history',
    summary:
      'An academic introduction to Ogume’s geographic placement in Ndokwa West Local Government Area, Delta State, and the enduring unity of its seven constituent villages.',
    body: `Situated within Ndokwa West Local Government Area of Delta State in southern Nigeria (approx. 5.7555° N, 6.3306° E; postal code 322103), near the LGA headquarters at Kwale (Utagba-Ogbe), Ogume is an ancient Ukwuani-speaking clan organized across seven recognized quarters: Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime.\n\nPositioned in the fertile western Niger Delta lowland belt associated with the Ase and Ethiope river systems, Ogume’s economy and seasonal calendar have long centered on yam and cassava cultivation, palm produce, artisanal craft, and inland trade.\n\nTraditional civic order in Ogume balances moral seniority with executive coordination: the Okpala-Uku (eldest surviving male-lineage custodian), the Onotu-Uku (executive community leader), councils of elders, age-grade associations (Otu), and women’s guilds—gathering at the central Olile square.\n\nIn keeping with rigorous historical scholarship, this archive distinguishes documented administrative and geographic facts from multi-wave oral traditions (including Benin “Ogume Idu” and lower Niger memories)—inviting recognized Ogume elders and historians to refine every chapter through verified submissions.`,
    epistemicClassification: 'documented_history',
    citations: 'Delta State Ndokwa West Administrative Gazetteer (Est. 1991); Comparative Ukwuani Ethnographic Literature.',
    authorName: 'Ogume Editorial & Historical Board',
    publishedDate: '2026',
    status: 'published',
    imageUrl: GENERATED_ASSETS.heroLandscape,
  },
  {
    id: 'art-2',
    slug: 'nduku-harvest-renewal-and-hospitality',
    title: 'Nduku Ogume: Homecoming, Thanksgiving, and Communal Unity',
    category: 'Festivals',
    pageTarget: 'nduku-festival',
    summary:
      'Exploring the civic and cultural vitality of Nduku Ogume—how November thanksgiving and Olile age-grade processions reinforce unity across all quarters.',
    body: `Across Ogume’s cultural calendar, the Nduku Ogume Festival—traditionally celebrated in November—stands as a landmark homecoming and communal thanksgiving rooted in agricultural abundance.\n\nFamilies prepare compounds, welcome returning sons and daughters with the breaking of kola nut (Oji), and share celebratory feasts of pounded yam (Nni Ji), Ofe Akwu, Usi, and Ofe Nsalla. Delegations from Ogume’s seven quarters converge at Olile, led by age-grade fellowships, traditional rulers, masquerades, and Egu Ukele ensembles.\n\nWhile public processions and feasts fill village squares with vitality, sacred preparatory observances remain the province of traditional custodians and are respectfully honored without trespassing restricted ritual boundaries.`,
    epistemicClassification: 'community_account',
    citations: 'Ogume Festival Calendar & Ndokwa West Cultural Documentation; Open for quarter-specific calendar annotations.',
    authorName: 'Ogume Cultural Curators',
    publishedDate: '2026',
    status: 'published',
    imageUrl: GENERATED_ASSETS.ndukuRegalia,
  },
  {
    id: 'art-3',
    slug: 'digital-memory-project-launch-notice',
    title: 'Call for Family Photographs, Elder Interviews, and Village Chronicles',
    category: 'Community News',
    pageTarget: 'news',
    summary:
      'Sample Community Notice: The Ogume Digital Memory Project invites verified submissions from elders, local historians, and diaspora families worldwide.',
    body: `[Sample Notice — Editable via Admin CMS]\n\nTo preserve Ogume’s living story with complete historical integrity, the curatorial board has opened the Ogume Digital Memory Project. Community members are invited to contribute verified family photographs (especially 1940s–1990s), audio recordings of traditional songs, Ukele performance footage, and written village histories.\n\nEvery submission passes through a transparent editorial and historian review queue before publication, and contributors retain the permanent right to request corrections or removal at any time.`,
    epistemicClassification: 'contemporary_interpretation',
    citations: 'Ogume Digital Heritage Editorial Charter (2026).',
    authorName: 'Archival Curatorial Team',
    publishedDate: '2026',
    status: 'published',
    imageUrl: GENERATED_ASSETS.archiveManuscript,
  },
];

export const INITIAL_MEMORY_SUBMISSIONS: MemorySubmission[] = [
  {
    id: 'mem-sample-1',
    submitterUid: 'sample-curator',
    contributorName: 'Sample Archive Entry (Awaiting Community Submission)',
    submissionType: 'ancestral_story',
    title: 'Sample Oral Account: Kola Nut Blessings at Dawn Deliberations',
    dateCaptured: 'Sample Record · 2026',
    locationVillage: 'Ogbe-Ogume',
    description:
      'Sample entry demonstrating how verified community memories appear once approved by historians. Elders open dawn council meetings with prayers over kola nut (Oji) for peace across all seven quarters of Ogume, truthfulness in judgment, and protection for sons and daughters abroad.',
    permissionGranted: true,
    permissionStatement: 'Sample demonstration record clearly labeled for community onboarding.',
    approvalStatus: 'approved',
    verificationStatus: 'community_verified',
    correctionRequested: false,
    removalRequested: false,
    editorialNote: 'Sample reference entry — replace or supplement with authenticated resident submissions.',
    createdAtLabel: '2026-12-01',
  },
  {
    id: 'mem-sample-2',
    submitterUid: 'sample-curator',
    contributorName: 'Sample Archive Entry (Music Documentation)',
    submissionType: 'traditional_song',
    title: 'Sample Field Note: Call-and-Response Moral Proverbs in Egu Ukele',
    dateCaptured: 'Sample Record · 2026',
    locationVillage: 'Ogbe-Ole',
    description:
      'Sample archival entry illustrating traditional song documentation. Ukele lead vocalists weave historical praise, witty social commentary, and moral proverbs over interlocking slit-gong and membrane-drum patterns.',
    permissionGranted: true,
    permissionStatement: 'Sample demonstration record clearly labeled for community onboarding.',
    approvalStatus: 'approved',
    verificationStatus: 'elder_endorsed',
    correctionRequested: false,
    removalRequested: false,
    editorialNote: 'Sample reference entry — upload audio/video recordings via the submission portal.',
    createdAtLabel: '2026-12-01',
  },
];

export const UKWUANI_PHRASES: UkwuaniPhrase[] = [
  {
    id: 'phr-1',
    ukwuani: 'Daịlẹ',
    english: 'Warm Ukwuani Greeting / Welcome / Well done',
    phonetic: 'dah-ee-leh',
    category: 'Greetings',
    culturalContext: 'A hallmark everyday Ukwuani–Ndokwa salutation used to greet someone warmly or acknowledge their presence and labor.',
  },
  {
    id: 'phr-2',
    ukwuani: 'Ogume Idu! / Ogume Idu Ọmamma',
    english: 'Traditional Panegyric & Praise Salutation of Ogume',
    phonetic: 'oh-goo-meh ee-doo aw-mah-mah',
    category: 'Ceremonial',
    culturalContext: 'Historic praise name (efa-otutu) invoked at town assemblies and Olile gatherings, recalling ancestral strength and historical Idu (Benin) memory.',
  },
  {
    id: 'phr-3',
    ukwuani: 'Nnọọ / Nnọọnụ',
    english: 'Welcome (singular / plural)',
    phonetic: 'nnaw-aw / nnaw-aw-noo',
    category: 'Ceremonial',
    culturalContext: 'Shared Igboid expression spoken warmly when guests enter a family compound or during diaspora homecomings.',
  },
  {
    id: 'phr-4',
    ukwuani: 'Ọjị abịala',
    english: 'Kola nut has arrived (symbol of peace and hospitality)',
    phonetic: 'aw-jee ah-bee-ah-lah',
    category: 'Ceremonial',
    culturalContext: 'Formal presentation of kola nut (Cola acuminata) before any council deliberation, marriage rite, or household blessing.',
  },
  {
    id: 'phr-5',
    ukwuani: 'Ị bọọla chi? / Mma-mma',
    english: 'Have you woken well? / Good greeting (shared Igboid expression)',
    phonetic: 'ee baw-aw-lah chee / mmah-mmah',
    category: 'Greetings',
    culturalContext: 'Morning salutation widely understood across Ukwuani and wider Anioma / Igboid speech communities.',
  },
  {
    id: 'phr-6',
    ukwuani: 'Ndị ichie / Okpala-Uku',
    english: 'Respected elders of the council / Senior ancestral custodian',
    phonetic: 'ndee ee-chee-eh / oh-kpah-lah oo-koo',
    category: 'Kinship',
    culturalContext: 'Honors the elders and senior lineage head who preserve custom, land stewardship, and peace.',
  },
  {
    id: 'phr-7',
    ukwuani: 'Udo dịrị Ogume',
    english: 'May peace abide in Ogume',
    phonetic: 'oo-daw dee-ree oh-goo-meh',
    category: 'Proverbs',
    culturalContext: 'A closing blessing spoken at community councils, Olile assemblies, and festival prayers.',
  },
  {
    id: 'phr-8',
    ukwuani: 'Ka chi fo',
    english: 'Goodnight / Until daybreak',
    phonetic: 'kah chee faw',
    category: 'Everyday',
    culturalContext: 'Evening parting phrase wishing peaceful rest until dawn.',
  },
];

export const TRADITIONAL_DISHES: TraditionalDish[] = [
  {
    id: 'dish-1',
    name: 'Palm-Nut Soup (Ofe Akwụ / Banga)',
    ukwuaniName: 'Ofe Akwụ',
    category: 'Soups & Stews',
    keyIngredients: 'Fresh palm fruit extract (akwu), smoked river catfish, aromatic Delta banga spices (ataiko, oburunbebe stick), scent leaf, bitterleaf.',
    culturalOccasion: 'Cornerstone of Sunday family meals, November Nduku homecomings, and welcoming honored guests.',
    preparationNotes: 'Palm nuts are boiled, pounded, and extracted for rich amber concentrate, then slow-simmered in blackened clay pots with river fish and paired with Usi or pounded yam.',
    imageUrl: GENERATED_ASSETS.ukwuaniCuisine,
  },
  {
    id: 'dish-2',
    name: 'Pounded Yam',
    ukwuaniName: 'Nni Ji',
    category: 'Staples',
    keyIngredients: 'White yam (Dioscorea rotundata) boiled and pounded in a carved wooden mortar with pestle.',
    culturalOccasion: 'Primary ceremonial swallow served during Nduku new-yam observances and elder hospitality feasts.',
    preparationNotes: 'Requires rhythmic pounding until smooth, elastic, and steaming.',
  },
  {
    id: 'dish-3',
    name: 'White Pepper Soup (Ofe Nsala)',
    ukwuaniName: 'Ofe Nsalla',
    category: 'Soups & Stews',
    keyIngredients: 'Fresh catfish or goat meat, uda (grains of Selim), ehuru (calabash nutmeg), uziza or utazi leaf, ogiri/okpei, thickened naturally with boiled yam chunks—prepared strictly without palm oil.',
    culturalOccasion: 'Postpartum nourishment, elders’ hospitality, and cool rainy-season evenings.',
    preparationNotes: 'Cooked without palm oil so its signature light color and aromatic herbal heat stay clean and restorative.',
  },
  {
    id: 'dish-4',
    name: 'Cassava Starch',
    ukwuaniName: 'Usi',
    category: 'Staples',
    keyIngredients: 'Fresh wet cassava starch strained and turned over gentle heat with a touch of red palm oil.',
    culturalOccasion: 'Quintessential Delta swallow enjoyed alongside rich palm-nut (Ofe Akwụ / Banga) or Owo soups across Ndokwa West.',
    preparationNotes: 'Stirred continuously with a wooden paddle until golden, glossy, translucent, and pliable.',
  },
  {
    id: 'dish-5',
    name: 'Kola Nut & Alligator Pepper Platter',
    ukwuaniName: 'Ọjị na Ose Ọjị',
    category: 'Ceremonial Foods',
    keyIngredients: 'Multi-lobed kola nut (Cola acuminata) paired with alligator pepper or roasted groundnut paste.',
    culturalOccasion: 'Mandatory opening gesture of peace at every council meeting, marriage inquiry, and ancestral blessing.',
    preparationNotes: 'Presented in a wooden bowl (okwa oji), blessed by the eldest person present, and shared in customary order.',
  },
  {
    id: 'dish-6',
    name: 'Fresh Raffia & Oil Palm Wine',
    ukwuaniName: 'Mmanya Ngwọ / Mmanya Nkwụ',
    category: 'Indigenous Beverages',
    keyIngredients: 'Naturally tapped sap from raffia palm or oil palm trunks.',
    culturalOccasion: 'Libations, marriage negotiations, age-grade gatherings, and festival toasts.',
    preparationNotes: 'Collected at dawn in calabashes and served fresh with crisp natural effervescence.',
  },
];

export const NOTABLE_PEOPLE_FRAMEWORK: NotablePerson[] = [
  {
    id: 'pers-1',
    name: 'The Okpala-Uku, Onotu-Uku & Council of Elders',
    titleOrRole: 'Custodians of Customary Law & Executive Governance',
    village: 'All Seven Villages',
    era: 'Continuous Institution',
    domain: 'Traditional Governance & Jurisprudence',
    biography:
      'In Ogume’s customary system, the Okpala-Uku (eldest male-lineage spiritual and land custodian) works alongside the executive Onotu-Uku and quarter elders to safeguard peace, arbitrate disputes, and oversee Olile gatherings. Individual officeholders are inducted strictly upon council verification.',
    verificationStatus: 'verified_community_record',
  },
  {
    id: 'pers-2',
    name: 'Master Egu Ukele Composers & Ensemble Leaders',
    titleOrRole: 'Oral Poets, War-Dance Custodians & Percussionists',
    village: 'Ogbe-Ole & Sister Quarters',
    era: '19th – 21st Century',
    domain: 'Music, Heroic Dance & Cultural Memory',
    biography:
      'Lead vocalists, slit-gong players, and choreographers who sustain Ogume’s heroic Egu Ukele music and dance cycles across Ikenge and Nduku festivals. Specific named maestros can be inducted into this directory through the Admin & Historian CMS.',
    verificationStatus: 'requires_elder_verification',
  },
  {
    id: 'pers-3',
    name: 'Ogume Educators, Scholars & Civic Pioneers',
    titleOrRole: 'Architects of Literacy & Community Development',
    village: 'Ogume & Diaspora',
    era: '20th – 21st Century',
    domain: 'Education, Medicine, Law & Public Service',
    biography:
      'Generations of Ogume men and women who built early community schools, mentored youth across Nigeria, and carried Ogume’s ethos into international academia and public service. Verified individual biographies are published upon family submission.',
    verificationStatus: 'requires_elder_verification',
  },
];
