export type LanguageCode = 'en' | 'gu' | 'hi';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  shortCode: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', shortCode: 'EN' },
  { code: 'gu', nativeLabel: 'ગુજરાતી', englishLabel: 'Gujarati', shortCode: 'ગુજ' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', shortCode: 'हिं' },
];

export interface LocalizedServiceCopy {
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
}

export interface LocalizedBeforeAfterCopy {
  title: string;
  category: string;
  location: string;
  summary: string;
  scopeNotes: string[];
}

export interface LocalizedProjectCopy {
  title: string;
  categoryLabel: string;
  location: string;
  area: string;
  style: string;
  introduction: string;
  designConcept: string;
  moodboard: { name: string; finish: string }[];
  galleryCaptions: string[];
}

export interface LocalizedGalleryCopy {
  title: string;
  subtitle: string;
}

export interface LocalizedProcessCopy {
  title: string;
  description: string;
  deliverable: string;
}

export interface LocalizedWhyCopy {
  title: string;
  description: string;
}

export interface LocalizedMaterialCopy {
  name: string;
  originNote: string;
  description: string;
}

export interface LocalizedTestimonialCopy {
  projectType: string;
  location: string;
  feedback: string;
}

export interface LocaleBundle {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    beforeAfter: string;
    process: string;
    contact: string;
    getQuote: string;
    followUs: string;
    followUsInstagram: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
    primaryNavAria: string;
    mobileNavAria: string;
  };
  hero: {
    locationShort: string;
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    exploreProjects: string;
    bookConsultation: string;
    showroomStripLeft: string;
    showroomStripCity: string;
    showroomStripScope: string;
    scrollToExplore: string;
    heroAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    showroomLabel: string;
    showroomTitle: string;
    experienceStrip: string;
    viewWorksCta: string;
    pillars: { title: string; text: string }[];
    founderEyebrow: string;
    founderRole: string;
    founderNote: string;
    exploreDisciplines: string;
  };
  scene3d: {
    eyebrow: string;
    heading: string;
    description: string;
    fallbackNotice: string;
    studyLabel: string;
    orbitHint: string;
    showControls: string;
    hideControls: string;
    moods: { golden: string; daylight: string; evening: string };
    schemes: { 'forest-walnut': string; 'ivory-brass': string; 'sage-oak': string };
    layersLabel: string;
    cameras: { overview: string; elevation: string; detail: string };
    resetTitle: string;
  };
  servicesSection: {
    eyebrow: string;
    heading: string;
    description: string;
    exploreService: string;
    deliverablesUnit: string;
    modalServicePrefix: string;
    modalScopeTitle: string;
    close: string;
    enquireService: string;
  };
  beforeAfterSection: {
    eyebrow: string;
    heading: string;
    description: string;
    keyElements: string;
    includedTag: string;
    planSimilar: string;
    beforeBadge: string;
    afterBadge: string;
    fullscreenView: string;
    fullscreenHint: string;
    closeFullscreen: string;
  };
  portfolioSection: {
    eyebrow: string;
    heading: string;
    description: string;
    filters: {
      ALL: string;
      RESIDENTIAL: string;
      COMMERCIAL: string;
      KITCHEN: string;
      BEDROOM: string;
      'LIVING ROOM': string;
    };
    viewCaseStudy: string;
  };
  projectDetail: {
    backToPortfolio: string;
    introHeading: string;
    conceptHeading: string;
    moodboardEyebrow: string;
    moodboardHeading: string;
    galleryEyebrow: string;
    galleryHeading: string;
    beforeAfterEyebrow: string;
    dragHint: string;
    ctaEyebrow: string;
    ctaHeadingPrefix: string;
    ctaDescription: string;
    bookConsultation: string;
    relatedProjects: string;
    viewAllProjects: string;
    loadingShowcase: string;
  };
  gallerySection: {
    eyebrow: string;
    heading: string;
    description: string;
    categories: {
      'All Works': string;
      'Living & Sofas': string;
      'Bedrooms & Beds': string;
      'Home Theater & Lighting': string;
      'Curtains & Blinds': string;
      'Wall Art & Decor': string;
      'Showroom & Craft': string;
    };
    inspect: string;
    requestSimilar: string;
    enquiryPrefix: string;
    closeViewer: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  processSection: {
    eyebrow: string;
    heading: string;
    description: string;
    whyEyebrow: string;
    whyHeading: string;
  };
  materialsSection: {
    eyebrow: string;
    heading: string;
    description: string;
    testimonialsEyebrow: string;
    testimonialsHeading: string;
    sampleReviewBadge: string;
    igEyebrow: string;
    igHeading: string;
    followInstagram: string;
    igConfigNotice: string;
    igRequestHandle: string;
  };
  consultationSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    enquiryPrefillPrefix: string;
    labels: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      propertyType: string;
      spaceToDesign: string;
      budget: string;
      preferredMethod: string;
      projectDetails: string;
      projectDetailsPlaceholder: string;
    };
    propertyTypes: string[];
    spacesToDesign: string[];
    budgetRanges: string[];
    contactMethods: string[];
    errors: {
      invalidName: string;
      invalidPhone: string;
      invalidEmail: string;
    };
    submitEnquiry: string;
    whatsappStudio: string;
    callDirect: string;
    briefPrepared: string;
    briefNotice: string;
    sendViaWhatsapp: string;
    copiedBrief: string;
    copyDetails: string;
    visitStudio: string;
    businessCategory: string;
    foundedBy: string;
    studioAddress: string;
    addressValue: string;
    directPhoneWhatsapp: string;
    workingHours: string;
    monSatLabel: string;
    sunLabel: string;
    openGoogleMaps: string;
    callNow: string;
    followUs: string;
    mapTitle: string;
    mapShortLocation: string;
    directions: string;
  };
  footer: {
    description: string;
    followUs: string;
    navigationTitle: string;
    servicesTitle: string;
    studioContactTitle: string;
    founderLabel: string;
    googleMapsLink: string;
    whatsappLink: string;
    copyrightRegion: string;
    demoDisclaimer: string;
  };
  floatingWhatsapp: {
    label: string;
    ariaLabel: string;
  };
  data: {
    services: Record<string, LocalizedServiceCopy>;
    beforeAfter: Record<string, LocalizedBeforeAfterCopy>;
    projects: Record<string, LocalizedProjectCopy>;
    gallery: Record<string, LocalizedGalleryCopy>;
    process: LocalizedProcessCopy[];
    whyChoose: LocalizedWhyCopy[];
    materials: Record<string, LocalizedMaterialCopy>;
    testimonials: Record<string, LocalizedTestimonialCopy>;
  };
}
