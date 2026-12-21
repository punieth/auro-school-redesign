export type AssetClearance = 'public-safe' | 'approval-required';

export interface SchoolAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  clearance: AssetClearance;
  fallbackSrc?: string;
  fallbackAlt?: string;
}

export const SCHOOL_ASSETS: Record<string, SchoolAsset> = {
  logoPrimary: {
    id: 'IMG-001',
    src: '/media/img-001_auro-logo.png',
    alt: 'The Auro School official logo',
    caption: 'Primary school logo',
    clearance: 'public-safe',
  },
  logoEmblemWhite: {
    id: 'IMG-008',
    src: '/media/img-008_aurowhite1.png',
    alt: 'The Auro School emblem',
    caption: 'White geometric emblem',
    clearance: 'public-safe',
  },
  logoSact: {
    id: 'IMG-043',
    src: '/media/img-043_SACT-Logo.png',
    alt: 'Sri Aurobindo Complex Trust crest',
    caption: 'Sri Aurobindo Complex Trust',
    clearance: 'public-safe',
  },
  campusFacade: {
    id: 'IMG-052',
    src: '/media/img-052_campus123.jpg',
    alt: 'The Auro School campus exterior with terracotta planters, greenery, brick louvers, and Kannada-English signage',
    caption: 'Campus arrival facade with terracotta brick louvers and planters (IMG-052)',
    clearance: 'public-safe',
  },
  courtyardWide: {
    id: 'IMG-019',
    src: '/media/img-019_FRONT-VIEW-2.jpg',
    alt: 'Open central courtyard at The Auro School framed by amphitheatre steps and terracotta louvered wings',
    caption: 'Central courtyard, amphitheatre steps, and louvered facade (IMG-019)',
    clearance: 'public-safe',
  },
  courtyardHeritage: {
    id: 'IMG-101',
    src: '/media/img-101_FRONT-VIEW-1.jpg',
    alt: 'Sunlit wing of The Auro School showing vertical terracotta brick screens and courtyard paving',
    caption: 'East courtyard elevation and vertical terracotta louvers (IMG-101)',
    clearance: 'public-safe',
  },
  campusAngle3: {
    id: 'IMG-034',
    src: '/media/img-034_FRONT-VIEW-3.jpg',
    alt: 'Exterior architectural view of The Auro School campus',
    caption: 'Campus exterior perspective (IMG-034)',
    clearance: 'public-safe',
  },
  auroComplex: {
    id: 'IMG-047',
    src: '/media/img-047_aurocomplex1.jpg',
    alt: 'Sri Aurobindo Complex Trust meditation hall surrounded by mature trees in Bengaluru',
    caption: 'Sri Aurobindo Complex Trust, Bengaluru (IMG-047)',
    clearance: 'public-safe',
  },
  lineagePortrait: {
    id: 'IMG-124',
    src: '/media/img-124_sri-auro-mother.png',
    alt: 'Sri Aurobindo and The Mother',
    caption: 'Sri Aurobindo and The Mother — philosophical inspiration (IMG-124)',
    clearance: 'public-safe',
  },
  sunlitLibrary: {
    id: 'IMG-096',
    src: '/media/img-096_FRONT-VIEW-4.jpg',
    alt: 'Students reading and writing quietly around a sunlit wooden library table in front of bookshelves',
    caption: 'Quiet library study in natural light (IMG-096 · School approval required)',
    clearance: 'approval-required',
    fallbackSrc: '/media/img-019_FRONT-VIEW-2.jpg',
    fallbackAlt: 'Sunlit central courtyard at The Auro School (external-safe architectural placeholder)',
  },
  projectLearning: {
    id: 'IMG-065',
    src: '/media/img-065_projectbasedlearning.jpg',
    alt: 'Students collaborating over hands-on classroom building materials and inquiry projects',
    caption: 'Hands-on classroom inquiry (IMG-065 · School approval required)',
    clearance: 'approval-required',
    fallbackSrc: '/media/img-052_campus123.jpg',
    fallbackAlt: 'The Auro School campus exterior (external-safe architectural placeholder)',
  },
  outdoorFieldTrip: {
    id: 'IMG-110',
    src: '/media/img-110_j1.jpg',
    alt: 'Students seated together during an outdoor cultural field trip under a traditional tiled pavilion',
    caption: 'Experiential field discovery (IMG-110 · School approval required)',
    clearance: 'approval-required',
    fallbackSrc: '/media/img-047_aurocomplex1.jpg',
    fallbackAlt: 'Sri Aurobindo Complex surrounded by trees (external-safe placeholder)',
  },
  outdoorSports: {
    id: 'IMG-068',
    src: '/media/img-068_sportstas.jpg',
    alt: 'Students playing basketball together in an open-air sports session',
    caption: 'Outdoor movement and team play (IMG-068 · School approval required)',
    clearance: 'approval-required',
    fallbackSrc: '/media/img-019_FRONT-VIEW-2.jpg',
    fallbackAlt: 'Open campus courtyard (external-safe placeholder)',
  },
  creativeArts: {
    id: 'IMG-257',
    src: '/media/img-257_t2.jpg',
    alt: 'Student engaged in creative expression and cultural learning',
    caption: 'Creative expression and arts (IMG-257 · School approval required)',
    clearance: 'approval-required',
    fallbackSrc: '/media/img-101_FRONT-VIEW-1.jpg',
    fallbackAlt: 'Terracotta louvered campus wing (external-safe placeholder)',
  },
  lampCeremony: {
    id: 'IMG-079',
    src: '/media/img-079_jothiprasan.jpg',
    alt: 'Traditional lamp lighting ceremony at The Auro School',
    caption: 'Lamp-lighting gathering (IMG-079 · School approval required)',
    clearance: 'approval-required',
    fallbackSrc: '/media/img-124_sri-auro-mother.png',
    fallbackAlt: 'Sri Aurobindo and The Mother (external-safe placeholder)',
  },
};

export const VERIFIED_FACTS = {
  name: 'The Auro School',
  kannadaName: 'ದಿ ಅರೋ ಸ್ಕೂಲ್',
  founded: '2024',
  network: 'AuroSchools · Sri Aurobindo Society',
  trust: 'Sri Aurobindo Complex Trust, Bengaluru',
  cbseAffiliation: 'CBSE Affiliated · No. 831544',
  schoolCode: 'School Code 47223',
  udise: 'UDISE 29324100667',
  locationShort: 'Kanakapura Main Road, Bengaluru',
  locationDetail: 'Edamadu Village, Harohalli Taluk (10 km past The Art of Living)',
  campusArea: '2.3 acres (9,308 sq. m)',
  classCap: 'Max 25 students per class',
  facilities: '22 classrooms · 5 labs · library · open courtyard',
  facultyNote: 'Teachers are affectionately called diyas — guides who awaken inner light.',
  principal: 'Mr. Timmanna Ganapati Hegde (M.Sc. Maths, B.Ed. · 29 yrs teaching, 10 yrs administration)',
  supportTeam: 'Vice-Principal Parvathi V · Dedicated Special Educator & Counselor',
};
