import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Globe,
  Lock,
  Mail,
  Music,
  Search,
  Send,
  ShieldCheck,
  Users,
  Utensils,
} from 'lucide-react';
import {
  CulturalCalendar,
  InteractiveTimeline,
  UkwuaniPhraseTrainer,
} from '../components/InteractiveWidgets';
import { MuseumImage } from '../components/MuseumImage';
import { useAuth } from '../context/AuthContext';
import { useHeritageData } from '../context/HeritageDataContext';
import {
  GENERATED_ASSETS,
  NOTABLE_PEOPLE_FRAMEWORK,
  TRADITIONAL_DISHES,
} from '../data/ogumeData';
import { ContactInquiry } from '../types/heritage';

interface EditorialPageProps {
  route: string;
  onNavigate: (path: string) => void;
}

interface PageMeta {
  kicker: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  epistemicNote: string;
  leadParagraph: string;
  sections: { heading: string; body: string }[];
  citations: string;
  related: { label: string; path: string }[];
}

const PAGE_CATALOG: Record<string, PageMeta> = {
  '/history': {
    kicker: 'Chapter I · Historical Monograph',
    title: 'History of Ogume',
    subtitle:
      'From ancestral settlement in the western Niger Delta to civic continuity within Ndokwa West Local Government Area, Delta State.',
    heroImage: GENERATED_ASSETS.palaceCourtyard,
    heroAlt: 'Ancestral council courtyard surrounded by sacred trees in golden light',
    epistemicNote:
      'Editorial Standard: Documented regional archives and oral traditions are explicitly separated below.',
    leadParagraph:
      'Situated in Ndokwa West Local Government Area of Delta State, Nigeria (Postal Code 322103; headquarters at nearby Kwale / Utagba-Ogbe), Ogume represents a resilient Ukwuani community organized as a seven-quarter confederation near the Ase and Ethiope river corridors. Across pre-colonial, colonial, and post-independence eras, its citizens forged a society defined by agrarian abundance, elder jurisprudence, and deep communal solidarity.',
    sections: [
      {
        heading: 'Pre-Colonial Civic Order & Economy',
        body: 'Before colonial boundary consolidation in the late nineteenth and early twentieth centuries, Ogume functioned within the broader Ukwuani cultural sphere—an egalitarian, lineage-based polity balancing spiritual custodianship under the Okpala-Uku with executive coordination under the Onotu-Uku and councils of elders (Ndi ichie). Public assemblies and clan-wide ceremonies gather at Olile, the central ancestral square in Ogbe-Ogume, sustained by yam, cassava, cocoyam, palm produce, and inland riverine trade.',
      },
      {
        heading: 'Colonial Administration & Educational Awakening',
        body: 'With British administrative expansion into the Aboh and Kwale divisions during the early twentieth century, Ogume engaged regional courts, Native Authorities, and early mission schools. Community-supported schooling opened avenues for Ogume scholars, civil servants, and artisans across Nigeria while oral histories remained safeguarded inside household compounds.',
      },
      {
        heading: 'Contemporary Ndokwa West & Global Horizons',
        body: 'Following the creation of Delta State and Ndokwa West LGA in 1991, Ogume deepened both civic infrastructure and cultural preservation. Today, home residents and an international diaspora collaborate through community unions and the Ogume Digital Memory Project to preserve verified chronologies for future generations.',
      },
    ],
    citations:
      'Delta State Ndokwa West Administrative Gazetteer (HQ: Kwale; Postal 322103); Comparative Ukwuani Ethnographic Literature; Community Oral History Registry.',
    related: [
      { label: 'Origins & Ancestral Heritage', path: '/origins' },
      { label: 'The Seven Villages', path: '/villages' },
      { label: 'Heritage & Digital Archives', path: '/archives' },
    ],
  },
  '/origins': {
    kicker: 'Chapter II · Ancestral Scholarship',
    title: 'Origins and Ancestral Heritage',
    subtitle:
      'Examining multi-wave migration memories, Ukwuani and Benin ("Ogume Idu") oral links, and kinship across the seven quarters.',
    heroImage: GENERATED_ASSETS.archiveManuscript,
    heroAlt: 'Archival oral history ledgers and brass conservation weights',
    epistemicNote:
      'Epistemic Transparency: Early origin narratives belong to living oral tradition and are open to verified compound refinements.',
    leadParagraph:
      'Questions of origin are among the most sacred chapters in Ogume’s memory. Oral traditions held across elders’ councils recount multi-wave ancestral settlements in the western Niger Delta plains—reflecting shared Ukwuani (Anioma) kinship alongside historical Benin Kingdom ("Ogume Idu!" / "Ogume Idu Ọmamma") and lower Niger / Aboh migration connections.',
    sections: [
      {
        heading: 'Multi-Migration Memory & Ukwuani Cultural Affinity',
        body: 'Linguistically and culturally, Ogume belongs to the Ukwuani family of Ndokwa West and Ndokwa East. Comparative historians examine shared institutions—such as the Okpala-Uku and Onotu-Uku titles, Oji (kola nut) rites, and the central Olile gathering square—alongside traditional praise phrases ("Ogume Idu!") as markers of layered regional settlement rather than a single unverified founder date.',
      },
      {
        heading: 'Safeguarding Multiple Quarter Accounts',
        body: 'Rather than imposing invented dates or flattening distinct family histories, this digital archive respects differences among quarter traditions across Ogbe-Ogume, Ogbagu, Ogbe-Ole, Utue, Igbe, Obodo-Ugwa, and Umuchime. Recognized compound elders and community historians may submit documented accounts via the Digital Memory Project for verification.',
      },
    ],
    citations:
      'Ogume Elders Oral History Charter; Comparative Ukwuani & Ndokwa Ethnographic Studies; Quarter Lineage Verification Desk.',
    related: [
      { label: 'History of Ogume', path: '/history' },
      { label: 'Traditional Institutions & Leadership', path: '/leadership' },
      { label: 'Submit Oral History', path: '/memory-project' },
    ],
  },
  '/culture': {
    kicker: 'Chapter III · Living Custom',
    title: 'Culture and Traditions',
    subtitle:
      'Hospitality, moral philosophy, age-grade solidarity, and the seasonal rhythms that bind Ogume together.',
    heroImage: GENERATED_ASSETS.ndukuRegalia,
    heroAlt: 'Traditional handwoven ceremonial cloth, coral beads, and cast-bronze staff',
    epistemicNote:
      'Cultural Ethics: Public traditions are celebrated openly; restricted esoteric knowledge is never published without custodian authorization.',
    leadParagraph:
      'Culture in Ogume is a lived grammar of respect, reciprocity, and celebration. From the warm Ukwuani greeting "Daịlẹ" and dawn breaking of kola nut (Oji) to age-grade civic service and clan gatherings at Olile square, everyday customs reinforce belonging across all seven villages.',
    sections: [
      {
        heading: 'Oji (Kola Nut) Diplomacy & Elder Reverence',
        body: 'No significant gathering begins without the presentation and blessing of kola nut (Oji). Spoken prayers invoke peace (Udo), truthfulness, long life, and protection for those at home and abroad.',
      },
      {
        heading: 'Age Grades (Otu) & Women’s Civic Guilds',
        body: 'Collective labor, compound stewardship, festival coordination, and mutual bereavement support are organized through structured age grades (Otu) and respected women’s assemblies—ensuring no household stands alone.',
      },
    ],
    citations: 'Ogume Cultural Stewardship Framework; Ukwuani Customary Practice Documentation.',
    related: [
      { label: 'Nduku Festival', path: '/nduku-festival' },
      { label: 'Ikenge Festival', path: '/ikenge-festival' },
      { label: 'Ukwuani Language & Expressions', path: '/language' },
    ],
  },
  '/nduku-festival': {
    kicker: 'Annual November Cultural Homecoming',
    title: 'Nduku Festival',
    subtitle:
      'Ogume’s flagship November thanksgiving, cultural homecoming, masquerade pageantry, and shared feast at Olile.',
    heroImage: GENERATED_ASSETS.ndukuRegalia,
    heroAlt: 'Ceremonial white woven cloth and coral regalia study',
    epistemicNote:
      'Calendar Notice: Nduku is observed annually in November, with exact dates announced by Ogume’s traditional leadership.',
    leadParagraph:
      'Nduku stands at the pinnacle of Ogume’s annual cultural year. Held in November, it draws sons, daughters, in-laws, and guests from across Nigeria and the global diaspora back to Ogume for ancestral thanksgiving, household reconciliation, and joyful celebration.',
    sections: [
      {
        heading: 'November Homecoming, Thanksgiving & Culinary Feasts',
        body: 'In the days leading up to Nduku, compounds are cleared, estranged relatives seek reconciliation, and households prepare pounded yam (Nni Ji) and cassava starch (Usi) alongside Ofe Akwụ (palm-nut banga soup) and Ofe Nsalla (white soup). Elders pour libations and invoke peace across every quarter.',
      },
      {
        heading: 'Pageantry at Olile & Egu Ukele Performances',
        body: 'Public celebrations converge at Olile, the historic town square in Ogbe-Ogume, alive with age-grade processions, cultural dances, masquerade appearances, and resounding Egu Ukele performances. Visitors are warmly received when observing local etiquette guided by elders.',
      },
    ],
    citations: 'Ogume Festival Calendar Registry; Ndokwa West Cultural Heritage Directory.',
    related: [
      { label: 'Ikenge Festival', path: '/ikenge-festival' },
      { label: 'Traditional Food & Cuisine', path: '/cuisine' },
      { label: 'Visit Ogume', path: '/visit' },
    ],
  },
  '/ikenge-festival': {
    kicker: 'Mid-Year Warrior & Thanksgiving Tradition',
    title: 'Ikenge Festival',
    subtitle:
      'A revered mid-year observance honoring ancestral courage, civic unity, and heroic memory across the seven villages.',
    heroImage: GENERATED_ASSETS.palaceCourtyard,
    heroAlt: 'Traditional royal courtyard in soft morning illumination',
    epistemicNote:
      'Sacred Boundary Notice: Specific liturgical rites of Ikenge remain restricted to traditional custodians and are respectfully omitted.',
    leadParagraph:
      'Observed during the mid-year cycle (June–September, commonly culminating in August–September), the Ikenge (Ikenga) festival honors civic valor, ancestral protection, and collective harmony across all seven quarters of Ogume.',
    sections: [
      {
        heading: 'Civic Courage & Public Assemblies at Olile',
        body: 'Ikenge brings quarters together in shared solidarity—affirming community peace, celebrating traditional leadership under the Okpala-Uku and Onotu-Uku, and featuring stirring performances of Egu Ukele war-dance music.',
      },
      {
        heading: 'Preserving Authentic Footage Safely',
        body: 'Only photography and video recordings explicitly cleared by festival custodians and community elders are published in the Digital Museum and Screening Room.',
      },
    ],
    citations: 'Ogume Traditional Council Public Calendar Guidelines.',
    related: [
      { label: 'Nduku Festival', path: '/nduku-festival' },
      { label: 'Traditional Dance & Masquerades', path: '/dance-masquerades' },
      { label: 'Video Documentaries', path: '/documentaries' },
    ],
  },
  '/ukele-music': {
    kicker: 'Ethnomusicology & Living Sound',
    title: 'Ukele Music and Egu Ukele',
    subtitle:
      'Heroic war-dance rhythms, slit wooden gongs, membrane drums, call-and-response proverbs, and the sonic memory of Ogume.',
    heroImage: GENERATED_ASSETS.ukeleInstruments,
    heroAlt: 'Handcrafted Nigerian slit wooden gong, drums, calabash rattles, and brass bells',
    epistemicNote:
      'Audio Preservation: Musicians and families are invited to upload authorized Egu Ukele recordings to the Memory Project.',
    leadParagraph:
      'Ukele music—and the vigorous Egu Ukele (Egwu Ukele) war-dance tradition native to Ogume—carries the martial spirit and poetic memory of the community. Originating in earlier eras of territorial defense, it survives today as a celebrated performance art during Ikenge, Nduku, and honorable civic occasions.',
    sections: [
      {
        heading: 'Anatomy of the Ensemble',
        body: 'Traditional ensembles pair carved wooden slit gongs (ekwe/ufie) that articulate tonal Ukwuani speech patterns with rope-tuned animal-hide drums, woven calabash shakers (ichaka/oyo), and iron bells that drive dancers’ synchronized, high-energy footwork.',
      },
      {
        heading: 'Heroic Memory & Social Commentary',
        body: 'Lead chanters act as moral historians—praising courage and community integrity, honoring departed elders, and reminding younger generations of the vigilance that preserved Ogume.',
      },
    ],
    citations: 'Ukwuani Musicology Survey; Ogume Digital Memory Project Audio Wing.',
    related: [
      { label: 'Traditional Dance & Masquerades', path: '/dance-masquerades' },
      { label: 'Video Documentaries', path: '/documentaries' },
      { label: 'Submit Song Recording', path: '/memory-project' },
    ],
  },
  '/dance-masquerades': {
    kicker: 'Choreography & Sacred Artistry',
    title: 'Traditional Dance and Masquerades',
    subtitle:
      'Rhythmic movement, ancestral symbolism, and the ethical stewardship of public performance.',
    heroImage: GENERATED_ASSETS.ndukuRegalia,
    heroAlt: 'Museum exhibition of woven ceremonial cloth and bronze insignia',
    epistemicNote:
      'Authenticity Pledge: This archive never substitutes masquerade photographs from unrelated towns. Authorized Ogume photography may be uploaded via the CMS.',
    leadParagraph:
      'Across Ogume’s village compounds and the central Olile square, dance translates communal joy and ancestral reverence into coordinated motion—while traditional masquerades appear within carefully observed customary seasons.',
    sections: [
      {
        heading: 'Choreography Across Generations',
        body: 'From rapid footwork led by women’s cultural groups to heroic Egu Ukele movements and athletic age-grade formations, traditional dance builds physical grace, discipline, and shared pride.',
      },
      {
        heading: 'Respecting Restricted Masquerade Protocols',
        body: 'Some masquerade traditions carry strict customary boundaries regarding photography, initiation, and public disclosure. This institution honors those boundaries completely, publishing visual records only with verified elder consent.',
      },
    ],
    citations: 'Ogume Cultural Ethics Charter; Open for Elder-Cleared Visual Submissions.',
    related: [
      { label: 'Ukele Music & Egu Ukele', path: '/ukele-music' },
      { label: 'Historical Gallery', path: '/gallery' },
      { label: 'Culture & Traditions', path: '/culture' },
    ],
  },
  '/leadership': {
    kicker: 'Customary Governance',
    title: 'Traditional Institutions and Leadership',
    subtitle:
      'The Okpala-Uku, Onotu-Uku, council of elders, titled custodians, women’s assemblies, and modern civic development unions.',
    heroImage: GENERATED_ASSETS.palaceCourtyard,
    heroAlt: 'Traditional council pavilion shaded by kola trees',
    epistemicNote:
      'Governance Accuracy: Official titleholders and historical succession lists are maintained exclusively through verified council records.',
    leadParagraph:
      'Ogume’s governance reflects the enduring wisdom of Ukwuani participatory gerontocracy—balancing spiritual seniority under the Okpala-Uku with executive coordination under the Onotu-Uku and broad seven-quarter consultation.',
    sections: [
      {
        heading: 'Okpala-Uku, Onotu-Uku & Council of Elders',
        body: 'At the spiritual pinnacle sits the Okpala-Uku—the eldest surviving male custodian—officiating ancestral prayers and upholding custom, while the Onotu-Uku serves as executive traditional leader coordinating council decisions, civic order, and public gatherings at Olile alongside quarter elders (Ndi ichie / Ikpala).',
      },
      {
        heading: 'Age Grades, Women’s Guilds & Development Unions',
        body: 'Complementing traditional councils, organized women’s leadership, age-grade associations (Otu), and Ogume community development unions bridge customary stewardship with schools, clinics, and modern civic infrastructure.',
      },
    ],
    citations: 'Ukwuani Customary Governance Studies; Ogume Civic Governance Documentation.',
    related: [
      { label: 'The Seven Villages', path: '/villages' },
      { label: 'Ogume People & Personalities', path: '/people' },
      { label: 'Contact & Records Desk', path: '/contact' },
    ],
  },
  '/people': {
    kicker: 'Biographical Registry',
    title: 'Ogume People and Personalities',
    subtitle:
      'Honoring elders, educators, cultural custodians, and pioneers across home and diaspora.',
    heroImage: GENERATED_ASSETS.archiveManuscript,
    heroAlt: 'Archival biographical ledgers and conservation tools',
    epistemicNote:
      'Biographical Integrity: Individual biographies are inducted only after family and historian verification—no names or titles are fabricated.',
    leadParagraph:
      'A community is defined by the character of its people. This directory honors the institutional stewards, artists, scholars, and civic builders who have shaped Ogume across generations.',
    sections: [],
    citations: 'Ogume Biographical Verification Board.',
    related: [
      { label: 'Traditional Institutions & Leadership', path: '/leadership' },
      { label: 'Ogume Diaspora', path: '/diaspora' },
      { label: 'Nominate a Verified Biography', path: '/memory-project' },
    ],
  },
  '/cuisine': {
    kicker: 'Culinary Heritage & Indigenous Knowledge',
    title: 'Traditional Food and Cuisine',
    subtitle:
      'Palm-nut delicacies, pounded yam, wild spices, earthenware craft, and the rituals of Ukwuani hospitality.',
    heroImage: GENERATED_ASSETS.ukwuaniCuisine,
    heroAlt: 'Traditional Niger Delta palm-nut banga soup in earthenware pot with pounded yam',
    epistemicNote:
      'Living Knowledge: Recipes and botanical spice names reflect living household traditions across Ogume.',
    leadParagraph:
      'In Ogume, food is medicine, memory, and diplomacy. Slow-simmered palm-nut soups, hand-pounded yam, river fish, and forest aromatics express deep ecological intimacy with the western Niger Delta.',
    sections: [],
    citations: 'Ogume Culinary Documentation Initiative.',
    related: [
      { label: 'Nduku Festival', path: '/nduku-festival' },
      { label: 'Ukwuani Language & Expressions', path: '/language' },
      { label: 'Visit Ogume', path: '/visit' },
    ],
  },
  '/language': {
    kicker: 'Linguistic Conservatory',
    title: 'Ukwuani Language and Expressions',
    subtitle:
      'Preserving greetings, proverbs, kinship vocabulary, and tonal music for home youth and the global diaspora.',
    heroImage: GENERATED_ASSETS.archiveManuscript,
    heroAlt: 'Archival linguistic notebooks and conservation magnifying loupe',
    epistemicNote:
      'Interactive Audio: Use the expression trainer below to review phonetics and hear guided speech synthesis.',
    leadParagraph:
      'Language carries the philosophy of a people. Spoken across Ogume’s seven villages, Ukwuani encodes respect for elders, collective unity, and poetic humor in every greeting and proverb.',
    sections: [],
    citations: 'Ukwuani Orthography & Community Language Preservation Project.',
    related: [
      { label: 'Ukele Music & Egu Ukele', path: '/ukele-music' },
      { label: 'Culture & Traditions', path: '/culture' },
      { label: 'Contribute Audio Proverbs', path: '/memory-project' },
    ],
  },
  '/visit': {
    kicker: 'Hospitality & Cultural Etiquette',
    title: 'Visit Ogume',
    subtitle:
      'Orientation for researchers, returning diaspora, and international cultural visitors traveling to Ndokwa West, Delta State.',
    heroImage: GENERATED_ASSETS.heroLandscape,
    heroAlt: 'Golden-hour palm forest road entering Ogume in Ndokwa West',
    epistemicNote:
      'Visitor Advisory: Always coordinate formal archival or festival photography visits through local community hosts.',
    leadParagraph:
      'Nestled along the tranquil forest corridors near Kwale (Utagba-Ogbe, LGA headquarters) in Ndokwa West, Delta State (5.7555° N, 6.3306° E · Postal Code 322103), Ogume welcomes respectful visitors, historians, and returning families with Ukwuani hospitality.',
    sections: [
      {
        heading: 'Getting to Ogume & Regional Access',
        body: 'Ogume lies roughly 5–10 minutes from Kwale (Utagba-Ogbe) and along road corridors linking Obiaruku, Asaba (Delta State capital), Warri, and Benin City. Mid-year Ikenge observances (June–September), November’s flagship Nduku homecoming, and the dry-season months (November–February) offer particularly vibrant cultural calendars.',
      },
      {
        heading: 'Cultural Etiquette for Researchers & Guests',
        body: 'Greet elders warmly ("Daịlẹ"), accept offered kola nut (Oji) with appreciation, seek explicit permission before photographing compounds or ceremonies at Olile or village squares, and respect all notices regarding sacred groves or restricted festival moments.',
      },
    ],
    citations: 'Ogume Hospitality & Visitor Protocol Desk.',
    related: [
      { label: 'The Seven Villages', path: '/villages' },
      { label: 'Nduku Festival', path: '/nduku-festival' },
      { label: 'Contact Heritage Desk', path: '/contact' },
    ],
  },
  '/diaspora': {
    kicker: 'Global Community Network',
    title: 'Ogume Diaspora',
    subtitle:
      'Connecting sons and daughters across Lagos, Abuja, Europe, North America, and beyond to the seven quarters.',
    heroImage: GENERATED_ASSETS.heroLandscape,
    heroAlt: 'Golden sunset over riverine avenue symbolizing homecoming',
    epistemicNote:
      'Homecoming & Continuity: Diaspora chapters partner directly with home councils on education, health, and heritage preservation.',
    leadParagraph:
      'Distance has never broken the bond between Ogume indigenes and their ancestral soil. Across Nigerian urban centers and continents worldwide, Ogume diaspora unions invest in youth scholarships, civic development, and cultural transmission to children raised abroad.',
    sections: [
      {
        heading: 'Raising the Next Generation with Roots',
        body: 'Through the Ukwuani Language Conservatory, interactive village profiles, and Video Documentaries, young diaspora members can hear ancestral rhythms, learn their family quarter’s traditions, and reconnect before returning home.',
      },
      {
        heading: 'Digitizing Family Albums Abroad',
        body: 'Many rare 1950s–1980s photographs and cassette recordings of Ogume elders reside in diaspora households in London, Houston, Lagos, or Toronto. Upload scans directly through the Ogume Digital Memory Project.',
      },
    ],
    citations: 'Ogume Global Diaspora Heritage Initiative.',
    related: [
      { label: 'Ogume Digital Memory Project', path: '/memory-project' },
      { label: 'Ukwuani Language & Expressions', path: '/language' },
      { label: 'Contact & Diaspora Registration', path: '/contact' },
    ],
  },
  '/news': {
    kicker: 'Community Chronicle',
    title: 'Community News and Events',
    subtitle:
      'Official cultural announcements, conservation milestones, festival calendars, and heritage dispatches.',
    heroImage: GENERATED_ASSETS.palaceCourtyard,
    heroAlt: 'Community council courtyard in morning light',
    epistemicNote:
      'Live CMS Feed: Announcements and cultural events below are managed directly by authorized Ogume editors.',
    leadParagraph:
      'Stay informed on community assemblies, digital archive milestones, Nduku and Ikenge seasonal schedules, and diaspora homecoming forums.',
    sections: [],
    citations: 'Ogume Editorial & Community News Desk.',
    related: [
      { label: 'Heritage & Digital Archives', path: '/archives' },
      { label: 'Ogume Diaspora', path: '/diaspora' },
      { label: 'Submit Event or Notice', path: '/contact' },
    ],
  },
  '/contact': {
    kicker: 'Correspondence & Stewardship',
    title: 'Contact and Contribute to Our Heritage',
    subtitle:
      'Connect with the curatorial board, submit historical corrections, request research access, or join the Memory Project.',
    heroImage: GENERATED_ASSETS.archiveManuscript,
    heroAlt: 'Conservation ledger desk for archival correspondence',
    epistemicNote:
      'Privacy & Review: Inquiries submitted by signed-in visitors are routed securely to the curatorial and elders verification desk.',
    leadParagraph:
      'This living museum grows through collaboration. Whether you are a community elder offering a lineage correction, a filmmaker holding archival Ogume footage, or an international researcher seeking archival citations, we welcome your message.',
    sections: [],
    citations: 'Ogume Curatorial Secretariat.',
    related: [
      { label: 'Ogume Digital Memory Project', path: '/memory-project' },
      { label: 'Heritage & Digital Archives', path: '/archives' },
      { label: 'The Seven Villages', path: '/villages' },
    ],
  },
};

export const EditorialPage: React.FC<EditorialPageProps> = ({ route, onNavigate }) => {
  const { articles, submitInquiry, inquiries } = useHeritageData();
  const { user, signInWithGoogle } = useAuth();
  const meta = PAGE_CATALOG[route] || PAGE_CATALOG['/history'];

  const [peopleSearch, setPeopleSearch] = useState('');
  const [dishCategory, setDishCategory] = useState<string>('All');
  const [senderName, setSenderName] = useState(user?.displayName || '');
  const [topic, setTopic] = useState<ContactInquiry['topic']>('heritage_contribution');
  const [villageFocus, setVillageFocus] = useState('All Seven Villages');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedOk, setSubmittedOk] = useState(false);
  const [formError, setFormError] = useState('');

  const pageSlug = route.replace('/', '');
  const dynamicArticles = articles.filter(
    (a) =>
      a.status === 'published' &&
      (a.pageTarget === pageSlug || (route === '/news' && a.category === 'Community News')),
  );

  const filteredPeople = NOTABLE_PEOPLE_FRAMEWORK.filter(
    (p) =>
      p.name.toLowerCase().includes(peopleSearch.toLowerCase()) ||
      p.domain.toLowerCase().includes(peopleSearch.toLowerCase()) ||
      p.village.toLowerCase().includes(peopleSearch.toLowerCase()),
  );

  const filteredDishes =
    dishCategory === 'All'
      ? TRADITIONAL_DISHES
      : TRADITIONAL_DISHES.filter((d) => d.category === dishCategory);

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (!user) return;
    if (message.trim().length < 10) {
      setFormError('Please provide at least 10 characters in your inquiry message.');
      return;
    }
    setSubmitting(true);
    try {
      await submitInquiry({
        senderName: (senderName || user.displayName || 'Community Member').trim(),
        topic,
        villageFocus,
        message: message.trim(),
      });
      setSubmittedOk(true);
      setMessage('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to send inquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-transparent text-[#121210] pb-24">
      {/* Editorial Hero */}
      <section className="bg-[#121210]/55 backdrop-blur-sm text-[#FBF9F5] py-16 md:py-24 border-b border-white/10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="museum-kicker text-[#C59B4F]">
              {meta.kicker}
            </p>
            <h1 className="museum-page-title tracking-[-0.005em]">
              {meta.title}
            </h1>
            <p className="text-base md:text-lg text-[#FBF9F5]/85 leading-[1.7] max-w-2xl">
              {meta.subtitle}
            </p>
            <p className="text-xs text-[#C59B4F]/95 tracking-wide pt-2 border-t border-white/10 max-w-xl">
              {meta.epistemicNote}
            </p>
          </div>
          <div className="lg:col-span-5">
            <MuseumImage src={meta.heroImage} alt={meta.heroAlt} priority />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1320px] mx-auto px-5 md:px-10 pt-12 space-y-12">
        <div className="rounded-2xl md:rounded-3xl bg-[#FBF9F5]/56 backdrop-blur-md border border-white/45 shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <p className="text-[17px] leading-[1.82] text-[#121210]/90 editorial-dropcap max-w-prose">
              {meta.leadParagraph}
            </p>

            {meta.sections.map((sec) => (
              <div key={sec.heading} className="pt-6 border-t border-black/10 space-y-3 max-w-prose">
                <h2 className="font-serif text-3xl font-medium text-[#121210]">{sec.heading}</h2>
                <p className="text-[16px] leading-[1.8] text-[#121210]/86">{sec.body}</p>
              </div>
            ))}

            {/* CMS Articles Mapped to This Page */}
            {dynamicArticles.length > 0 && (
              <div className="pt-8 border-t border-black/15 space-y-6">
                <p className="museum-kicker text-[#5B3212]">
                  Curated Publications & Dispatches
                </p>
                {dynamicArticles.map((art) => (
                  <article
                    key={art.id}
                    className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 md:p-8 space-y-4"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B3212]">
                      <span>{art.epistemicClassification.replace(/_/g, ' ')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{art.authorName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.publishedDate}</span>
                    </div>
                    <h3 className="font-serif text-2xl md:text-3xl font-medium">{art.title}</h3>
                    <div className="text-[15px] md:text-[16px] text-[#121210]/88 leading-[1.82] whitespace-pre-line max-w-prose">
                      {art.body}
                    </div>
                    {art.citations && (
                      <p className="text-xs text-[#121210]/72 pt-3 border-t border-black/10">
                        Sources: {art.citations}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Curatorial Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 space-y-3">
              <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Sources & Editorial Verification</span>
              </p>
              <p className="text-xs text-[#121210]/85 leading-relaxed">{meta.citations}</p>
            </div>

            <div className="rounded-xl border border-black/10 bg-[#FBF9F5]/44 p-6 space-y-3">
              <p className="museum-kicker text-[#5B3212]">
                Related Stories & Discoveries
              </p>
              <ul className="divide-y divide-black/10">
                {meta.related.map((rel) => (
                  <li key={rel.path}>
                    <button
                      type="button"
                      onClick={() => onNavigate(rel.path)}
                      className="w-full py-3 text-left text-sm font-medium text-[#121210] hover:text-[#5B3212] flex items-center justify-between cursor-pointer"
                    >
                      <span>{rel.label}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {route === '/ikenge-festival' || route === '/dance-masquerades' ? (
              <div className="rounded-2xl border border-white/15 bg-[#121210]/68 backdrop-blur-md text-[#FBF9F5] p-6 space-y-2">
                <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Sacred Knowledge Charter</span>
                </p>
                <p className="text-xs text-[#FBF9F5]/82 leading-relaxed">
                  Esoteric or restricted community rites are never published without explicit
                  authorization from traditional elders.
                </p>
              </div>
            ) : null}
          </aside>
        </div>

        {/* Page-Specific Interactive Modules */}
        {route === '/history' && <InteractiveTimeline onNavigate={onNavigate} />}

        {(route === '/culture' ||
          route === '/nduku-festival' ||
          route === '/ikenge-festival' ||
          route === '/news' ||
          route === '/visit') && <CulturalCalendar onNavigate={onNavigate} />}

        {route === '/language' && <UkwuaniPhraseTrainer />}

        {route === '/people' && (
          <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10">
              <div>
                <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
                  <Users className="w-3.5 h-3.5" />
                  <span>Notable People & Custodians Directory</span>
                </p>
                <h2 className="font-serif text-3xl font-medium mt-1">
                  Stewards of Ogume History & Society
                </h2>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#121210]/55" />
                <input
                  type="text"
                  value={peopleSearch}
                  onChange={(e) => setPeopleSearch(e.target.value)}
                  placeholder="Search role, domain, or village..."
                  aria-label="Search notable people directory"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/82 border border-black/15"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredPeople.map((person) => (
                <div key={person.id} className="rounded-xl bg-[#FBF9F5]/44 border border-black/10 p-6 space-y-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-[#5B3212]">
                    {person.village} · <span className="tabular-nums">{person.era}</span>
                  </p>
                  <h3 className="font-serif text-2xl font-medium">{person.name}</h3>
                  <p className="text-xs font-semibold text-[#153827]">{person.titleOrRole}</p>
                  <p className="text-sm text-[#121210]/86 leading-relaxed">{person.biography}</p>
                  <p className="text-[11px] font-medium text-[#121210]/68 pt-2 border-t border-black/10">
                    Status: {person.verificationStatus.replace(/_/g, ' ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {route === '/cuisine' && (
          <div className="rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-black/10">
              <div>
                <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
                  <Utensils className="w-3.5 h-3.5" />
                  <span>Traditional Food Directory</span>
                </p>
                <h2 className="font-serif text-3xl font-medium mt-1">
                  Indigenous Dishes & Ceremonial Foods
                </h2>
              </div>
              <div className="flex flex-wrap gap-1 rounded-xl bg-[#FBF9F5]/44 p-1 border border-black/10">
                {['All', 'Soups & Stews', 'Staples', 'Ceremonial Foods', 'Indigenous Beverages'].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setDishCategory(cat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                        dishCategory === cat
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDishes.map((dish) => (
                <div key={dish.id} className="rounded-xl bg-[#FBF9F5]/44 border border-black/10 p-6 space-y-3">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5B3212]">
                    {dish.category} · {dish.ukwuaniName}
                  </p>
                  <h3 className="font-serif text-2xl font-medium">{dish.name}</h3>
                  <p className="text-xs text-[#121210]/82">
                    <strong>Ingredients:</strong> {dish.keyIngredients}
                  </p>
                  <p className="text-xs text-[#121210]/82">
                    <strong>Occasion:</strong> {dish.culturalOccasion}
                  </p>
                  <p className="text-xs text-[#121210]/85 leading-relaxed pt-2 border-t border-black/10">
                    {dish.preparationNotes}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {route === '/ukele-music' && (
          <div className="rounded-2xl md:rounded-3xl border border-white/15 bg-[#121210]/65 backdrop-blur-md text-[#FBF9F5] p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="museum-kicker text-[#C59B4F] inline-flex items-center gap-2">
                <Music className="w-3.5 h-3.5" />
                <span>Egu Ukele Archival Initiative</span>
              </p>
              <h2 className="font-serif text-3xl font-medium tracking-[-0.005em]">
                Preserve Ukele Songs & Drum Recordings
              </h2>
              <p className="text-sm text-[#FBF9F5]/82">
                Watch documentary collections or upload verified audio/video recordings of Ukele
                performances to the Ogume Digital Memory Project.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/documentaries')}
                className="px-5 py-2.5 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold cursor-pointer"
              >
                Open Documentary Cinema
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/memory-project')}
                className="px-5 py-2.5 rounded-lg border border-white/25 text-xs font-medium cursor-pointer"
              >
                Submit Recording
              </button>
            </div>
          </div>
        )}

        {route === '/diaspora' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-6 space-y-2">
              <Globe className="w-5 h-5 text-[#5B3212]" />
              <h3 className="font-serif text-2xl font-medium">Diaspora Chapters</h3>
              <p className="text-sm text-[#121210]/86 leading-relaxed">
                Ogume indigenes across Nigeria, Europe, the Americas, and Asia collaborate to fund
                community scholarship and cultural preservation.
              </p>
            </div>
            <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-6 space-y-2">
              <Compass className="w-5 h-5 text-[#5B3212]" />
              <h3 className="font-serif text-2xl font-medium">Youth Roots Program</h3>
              <p className="text-sm text-[#121210]/86 leading-relaxed">
                Explore interactive village maps, Ukwuani expressions, and festival calendars to keep
                young diaspora generations connected to home.
              </p>
            </div>
            <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.14)] p-6 space-y-3">
              <ShieldCheck className="w-5 h-5 text-[#5B3212]" />
              <h3 className="font-serif text-2xl font-medium">Contribute Family Records</h3>
              <p className="text-sm text-[#121210]/86 leading-relaxed">
                Upload scanned family photographs and ancestral biographies through our moderated
                Memory Project.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/memory-project')}
                className="text-xs font-semibold text-[#153827] hover:underline cursor-pointer"
              >
                Open Memory Project →
              </button>
            </div>
          </div>
        )}

        {route === '/contact' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 rounded-2xl md:rounded-3xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md shadow-[0_12px_40px_rgba(18,18,16,0.16)] p-6 md:p-10 space-y-6">
              <div>
                <p className="museum-kicker text-[#5B3212] inline-flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Archival & Research Inquiry</span>
                </p>
                <h2 className="font-serif text-3xl font-medium mt-1">
                  Write to the Curatorial Secretariat
                </h2>
              </div>

              {!user ? (
                <div className="rounded-xl bg-[#FBF9F5]/46 border border-black/10 p-6 space-y-4">
                  <p className="text-sm text-[#121210]/85 leading-relaxed">
                    To protect contributor integrity and route responses accurately, please sign in
                    with Google before submitting an archival inquiry, village correction, or
                    research request.
                  </p>
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="px-6 py-3 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#153827] transition-colors cursor-pointer"
                  >
                    Sign In with Google to Send Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleInquirySubmit(e)} className="space-y-4">
                  {submittedOk && (
                    <div className="p-4 rounded-xl bg-[#153827] text-[#FBF9F5] text-xs flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C59B4F]" />
                      <span>Your inquiry has been logged securely for curatorial review.</span>
                    </div>
                  )}
                  {formError && (
                    <div className="p-3 rounded-xl bg-red-900/10 border border-red-900/30 text-xs text-red-900">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={senderName || user.displayName || ''}
                        onChange={(e) => setSenderName(e.target.value)}
                        className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">Inquiry Topic</label>
                      <select
                        value={topic}
                        onChange={(e) => setTopic(e.target.value as ContactInquiry['topic'])}
                        className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                      >
                        <option value="heritage_contribution">Heritage Contribution</option>
                        <option value="village_correction">Elder / Historian Correction</option>
                        <option value="research_access">Academic Research Access</option>
                        <option value="diaspora_network">Diaspora Chapter Collaboration</option>
                        <option value="visit_ogume">Visit Ogume Orientation</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Village / Quarter Focus (Optional)
                    </label>
                    <select
                      value={villageFocus}
                      onChange={(e) => setVillageFocus(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    >
                      <option value="All Seven Villages">All Seven Villages</option>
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
                    <label className="block text-xs font-medium mb-1">Message & Citations</label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share historical notes, correction details, research goals, or heritage collaboration proposals..."
                      className="w-full px-3 py-2 text-sm rounded-lg bg-[#FBF9F5]/85 border border-black/15"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-lg bg-[#121210] text-[#FBF9F5] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#153827] transition-colors inline-flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Sending...' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-white/15 bg-[#121210]/65 backdrop-blur-md text-[#FBF9F5] p-7 space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-[#C59B4F]">
                  Submit Photos, Songs, or Stories Directly
                </h3>
                <p className="text-sm text-[#FBF9F5]/82 leading-relaxed">
                  For family photographs, elder interviews, traditional songs, or village chronicles,
                  use the dedicated Ogume Digital Memory Project portal.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/memory-project')}
                  className="px-5 py-2.5 rounded-lg bg-[#C59B4F] text-[#121210] text-xs font-semibold cursor-pointer"
                >
                  Open Digital Memory Project
                </button>
              </div>

              {user && inquiries.length > 0 && (
                <div className="rounded-2xl border border-white/45 bg-[#FBF9F5]/56 backdrop-blur-md p-6 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5B3212]">
                    Your Recent Inquiries ({inquiries.length})
                  </p>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {inquiries.map((inq) => (
                      <div key={inq.id} className="pt-2 border-t border-black/10 text-xs">
                        <p className="font-medium">
                          {inq.topic.replace(/_/g, ' ')} · Status: {inq.status}
                        </p>
                        <p className="text-[#121210]/75 mt-1 line-clamp-2">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
