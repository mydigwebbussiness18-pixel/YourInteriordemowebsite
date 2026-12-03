import { STUDIO_CONFIG } from '../config/studioConfig';
import { RoomShellPreset } from '../utils/beforeShellGenerator';
import { MaterialSwatchKey } from '../utils/materialTextureGenerator';

export interface InteriorService {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  description: string;
  deliverables: string[];
  image: string;
  imagePosition?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  afterImage: string;
  beforeImage?: string;
  flipBeforeHorizontally?: boolean;
  shellPreset?: RoomShellPreset;
  scopeNotes: string[];
}

export type PortfolioFilter =
  | 'ALL'
  | 'RESIDENTIAL'
  | 'COMMERCIAL'
  | 'KITCHEN'
  | 'BEDROOM'
  | 'LIVING ROOM';

export interface PortfolioProject {
  slug: string;
  title: string;
  categoryLabel: string;
  filterTags: PortfolioFilter[];
  location: string;
  area: string;
  style: string;
  coverImage: string;
  featured?: boolean;
  introduction: string;
  designConcept: string;
  moodboard: { name: string; finish: string; hex: string }[];
  galleryImages: { src: string; caption: string; position?: string }[];
  beforeAfterId: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface WhyChooseFeature {
  number: string;
  title: string;
  description: string;
}

export interface MaterialShowcaseItem {
  id: string;
  name: string;
  originNote: string;
  description: string;
  swatchKey: MaterialSwatchKey;
}

export interface SampleTestimonial {
  id: string;
  clientName: string;
  projectType: string;
  location: string;
  rating: number;
  feedback: string;
}

export const DEMO_SERVICES: InteriorService[] = [
  {
    id: 'complete-home',
    number: '01',
    title: 'Complete Home Interior Design',
    shortTag: 'Proposed Service Category',
    description:
      'End-to-end spatial planning, bespoke millwork, lighting design, and cohesive styling tailored to how your family lives every day.',
    deliverables: ['Layout Architecture', '3D Visuals', 'Material Curation', 'Turnkey Styling'],
    image: STUDIO_CONFIG.images.heroLivingRoom,
    imagePosition: 'center center',
  },
  {
    id: 'luxury-villa',
    number: '02',
    title: 'Luxury Villa Interior Design',
    shortTag: 'Proposed Service Category',
    description:
      'Architectural interiors for expansive bungalows and villas featuring double-height volumes, natural stone cladding, and indoor-outdoor continuity.',
    deliverables: ['Double-Height Concepts', 'Custom Stonework', 'Bespoke Chandeliers'],
    image: STUDIO_CONFIG.images.villaDining,
    imagePosition: 'center center',
  },
  {
    id: 'apartment-interior',
    number: '03',
    title: 'Apartment Interior Design',
    shortTag: 'Proposed Service Category',
    description:
      'Smartly zoned 3BHK and 4BHK apartment interiors that maximize natural daylight, storage efficiency, and serene visual flow.',
    deliverables: ['Space Optimization', 'Modular Joinery', 'Acoustic & Light Balance'],
    image: STUDIO_CONFIG.images.heroLivingRoom,
    imagePosition: 'left center',
  },
  {
    id: 'living-room',
    number: '04',
    title: 'Living Room Interior Design',
    shortTag: 'Proposed Service Category',
    description:
      'Statement seating compositions, fluted walnut feature walls, curated art placement, and layered ambient lighting for warm hospitality.',
    deliverables: ['Feature Wall Panelling', 'Custom Seating', 'Curated Soft Furnishings'],
    image: STUDIO_CONFIG.images.heroLivingRoom,
    imagePosition: 'right center',
  },
  {
    id: 'master-bedroom',
    number: '05',
    title: 'Master Bedroom Design',
    shortTag: 'Proposed Service Category',
    description:
      'Restful private sanctuaries crafted with upholstered headboards, warm cove illumination, breathable linen palettes, and integrated dressing zones.',
    deliverables: ['Acoustic Paneling', 'Cove Lighting', 'Bespoke Bed & Side Tables'],
    image: STUDIO_CONFIG.images.bedroomSuite,
    imagePosition: 'center center',
  },
  {
    id: 'modular-kitchen',
    number: '06',
    title: 'Modular Kitchen Design',
    shortTag: 'Proposed Service Category',
    description:
      'Ergonomic culinary workspaces pairing matte architectural cabinetry, stone waterfall islands, concealed tall pantries, and durable hardware.',
    deliverables: ['Work-Triangle Planning', 'Stone Countertops', 'Built-in Appliance Integration'],
    image: STUDIO_CONFIG.images.modularKitchen,
    imagePosition: 'center center',
  },
  {
    id: 'wardrobe-storage',
    number: '07',
    title: 'Wardrobe & Storage Solutions',
    shortTag: 'Proposed Service Category',
    description:
      'Floor-to-ceiling wardrobes with fluted glass shutters, warm internal LED strips, velvet organizer drawers, and seamless flush finishes.',
    deliverables: ['Walk-in Closets', 'Fluted Glass Shutters', 'Custom Organizers'],
    image: STUDIO_CONFIG.images.bedroomSuite,
    imagePosition: 'right center',
  },
  {
    id: 'false-ceiling-lighting',
    number: '08',
    title: 'False Ceiling & Lighting Design',
    shortTag: 'Proposed Service Category',
    description:
      'Sculpted gypsum profiles, magnetic track lighting, warm architectural coves, and decorative brass fixtures calibrated for mood and clarity.',
    deliverables: ['Layered Lighting Plans', 'Profile Recessed LEDs', 'Fixture Selection'],
    image: STUDIO_CONFIG.images.villaDining,
    imagePosition: 'center top',
  },
  {
    id: 'tv-unit-furniture',
    number: '09',
    title: 'TV Unit & Furniture Design',
    shortTag: 'Proposed Service Category',
    description:
      'Custom media consoles, dining tables, study desks, and floating cabinetry built in natural veneers, stone inlays, and concealed cable routing.',
    deliverables: ['Concealed Wiring', 'Veneer & Stone Detailing', 'Bespoke Loose Furniture'],
    image: STUDIO_CONFIG.images.heroLivingRoom,
    imagePosition: 'right bottom',
  },
  {
    id: 'office-commercial',
    number: '10',
    title: 'Office & Commercial Interiors',
    shortTag: 'Proposed Service Category',
    description:
      'Refined workspaces, client lounges, and boutique retail studios engineered to reflect brand stature, acoustic comfort, and daily productivity.',
    deliverables: ['Reception & Lounges', 'Executive Cabins', 'Brand Materiality'],
    image: STUDIO_CONFIG.images.materialsBoard,
    imagePosition: 'center center',
  },
  {
    id: 'dining-room',
    number: '11',
    title: 'Dining Room Design',
    shortTag: 'Proposed Service Category',
    description:
      'Inviting dining spaces anchored by solid timber tables, upholstered seating, backlit crockery display units, and warm linear chandeliers.',
    deliverables: ['Custom Crockery Units', 'Statement Chandeliers', 'Tableware Vignettes'],
    image: STUDIO_CONFIG.images.villaDining,
    imagePosition: 'center bottom',
  },
  {
    id: 'turnkey-solutions',
    number: '12',
    title: 'Turnkey Interior Solutions',
    shortTag: 'Proposed Service Category',
    description:
      'Single-point design-to-execution stewardship covering civil modifications, MEP coordination, carpentry, painting, and final handover.',
    deliverables: ['Single-Point Supervision', 'Site Quality Checks', 'Scheduled Handover'],
    image: STUDIO_CONFIG.images.modularKitchen,
    imagePosition: 'left center',
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'living-room',
    title: 'Living Room Transformation',
    category: 'DEMO PROJECT · Living Room',
    location: 'Kudasan, Gandhinagar (Concept)',
    summary:
      'From bare cement-plastered shell and raw slab ceiling to a sunlit sanctuary with fluted walnut panelling, travertine stone, and deep forest velvet.',
    afterImage: STUDIO_CONFIG.images.heroLivingRoom,
    beforeImage: STUDIO_CONFIG.images.beforeBareLiving,
    flipBeforeHorizontally: true,
    scopeNotes: ['Fluted Walnut Feature Wall', 'Travertine Stone Flooring', 'Layered Architectural Lighting'],
  },
  {
    id: 'luxury-bedroom',
    title: 'Luxury Bedroom Transformation',
    category: 'DEMO PROJECT · Master Suite',
    location: 'Sargasan, Gandhinagar (Concept)',
    summary:
      'Bare plastered walls and exposed conduit chases transformed into a tranquil suite with bouclé panelling, cove lighting, and warm oak flooring.',
    afterImage: STUDIO_CONFIG.images.bedroomSuite,
    shellPreset: 'bedroom',
    scopeNotes: ['Upholstered Bouclé Headboard', 'Warm Cove False Ceiling', 'Brass Pendant Sconces'],
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Transformation',
    category: 'DEMO PROJECT · Culinary Space',
    location: 'Raysan, Gandhinagar (Concept)',
    summary:
      'Raw masonry and plumbing stub-outs reimagined into an ergonomic modular kitchen featuring matte forest cabinetry and a Calacatta marble island.',
    afterImage: STUDIO_CONFIG.images.modularKitchen,
    shellPreset: 'kitchen',
    scopeNotes: ['Waterfall Marble Island', 'Fluted Glass Crockery Unit', 'Handleless Matte Cabinetry'],
  },
  {
    id: 'apartment-interior',
    title: 'Apartment Interior Transformation',
    category: 'DEMO PROJECT · 4BHK Residence',
    location: 'Kudasan, Gandhinagar (Concept)',
    summary:
      'Complete conversion of an unfinished builder-grade apartment shell into a cohesive contemporary residence tailored for modern family living.',
    afterImage: STUDIO_CONFIG.images.heroLivingRoom,
    shellPreset: 'apartment',
    scopeNotes: ['Full Space Planning', 'Sheer & Blackout Drapery', 'Custom Brass Chandelier'],
  },
  {
    id: 'dining-area',
    title: 'Dining Area Transformation',
    category: 'DEMO PROJECT · Double-Height Dining',
    location: 'Infocity Corridor, Gandhinagar (Concept)',
    summary:
      'Transforming raw double-height concrete volume into an airy limewash dining pavilion anchored by solid walnut and sage linen seating.',
    afterImage: STUDIO_CONFIG.images.villaDining,
    shellPreset: 'dining',
    scopeNotes: ['Limewash Feature Wall', 'Solid Walnut Dining Table', 'Linear Brass Suspension'],
  },
  {
    id: 'complete-home',
    title: 'Complete Home Transformation',
    category: 'DEMO PROJECT · Turnkey Villa',
    location: 'Gandhinagar Region (Concept)',
    summary:
      'A holistic architectural interior evolution uniting living, dining, culinary, and private suites under a calm palette of ivory, sage, and walnut.',
    afterImage: STUDIO_CONFIG.images.villaDining,
    shellPreset: 'complete-home',
    scopeNotes: ['Turnkey Interior Execution', 'Material & Finish Harmony', 'Bespoke Millwork'],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'solitaire-pavilion-residence',
    title: 'The Solitaire Pavilion Residence',
    categoryLabel: 'DEMO PROJECT · Luxury Residences',
    filterTags: ['ALL', 'RESIDENTIAL', 'LIVING ROOM'],
    location: 'Kudasan, Gandhinagar',
    area: '3,400 sq. ft. Concept',
    style: 'Contemporary Warm Minimalism',
    coverImage: STUDIO_CONFIG.images.heroLivingRoom,
    featured: true,
    introduction:
      'Conceived as a serene urban sanctuary near Kudasan, this demonstration residence balances rich natural walnut joinery with sunlit travertine surfaces and deep botanical greens.',
    designConcept:
      'The spatial strategy eliminates visual clutter by integrating full-height fluted timber panelling with concealed storage doors, allowing natural daylight across sheer linen drapery to animate every texture from morning through dusk.',
    moodboard: [
      { name: 'Deep Forest Velvet', finish: 'Upholstery Accent', hex: '#162A22' },
      { name: 'American Walnut', finish: 'Fluted Wall Veneer', hex: '#4A3528' },
      { name: 'Honed Travertine', finish: 'Flooring & Plinth', hex: '#E2DACB' },
      { name: 'Champagne Brass', finish: 'Inlay & Chandelier', hex: '#C4A46D' },
    ],
    galleryImages: [
      { src: STUDIO_CONFIG.images.heroLivingRoom, caption: 'Main living pavilion with curved velvet seating', position: 'center center' },
      { src: STUDIO_CONFIG.images.villaDining, caption: 'Adjacent sunlit dining & gallery circulation', position: 'center center' },
      { src: STUDIO_CONFIG.images.materialsBoard, caption: 'Curated tactile stone, timber, and brass palette', position: 'center center' },
    ],
    beforeAfterId: 'living-room',
  },
  {
    slug: 'veranda-courtyard-villa',
    title: 'Veranda Courtyard Villa',
    categoryLabel: 'DEMO PROJECT · Contemporary Villas',
    filterTags: ['ALL', 'RESIDENTIAL'],
    location: 'Raysan, Gandhinagar',
    area: '4,800 sq. ft. Concept',
    style: 'Architectural Earthy Luxury',
    coverImage: STUDIO_CONFIG.images.villaDining,
    introduction:
      'A double-height villa dining and lounge concept designed around lush garden views, natural limewash walls, and sculpted solid wood furniture.',
    designConcept:
      'Vertical proportion is celebrated rather than overwhelmed—anchored by an eight-seater walnut dining table, muted sage upholstered chairs, and a restrained linear brass chandelier.',
    moodboard: [
      { name: 'Warm Limewash', finish: 'Hand-Troweled Wall', hex: '#EFEAE0' },
      { name: 'Sage Linen', finish: 'Dining Upholstery', hex: '#6E8272' },
      { name: 'Teak & Walnut', finish: 'Joinery & Furniture', hex: '#5A3F2E' },
      { name: 'Brushed Brass', finish: 'Architectural Lighting', hex: '#C4A46D' },
    ],
    galleryImages: [
      { src: STUDIO_CONFIG.images.villaDining, caption: 'Double-height dining pavilion overlooking greenery', position: 'center center' },
      { src: STUDIO_CONFIG.images.heroLivingRoom, caption: 'Connected courtyard living room', position: 'center center' },
      { src: STUDIO_CONFIG.images.bedroomSuite, caption: 'Upper level private suite', position: 'center center' },
    ],
    beforeAfterId: 'dining-area',
  },
  {
    slug: 'emerald-calacatta-kitchen',
    title: 'Emerald & Calacatta Culinary Studio',
    categoryLabel: 'DEMO PROJECT · Modular Kitchens',
    filterTags: ['ALL', 'KITCHEN', 'RESIDENTIAL'],
    location: 'Sargasan, Gandhinagar',
    area: '420 sq. ft. Kitchen Concept',
    style: 'Bespoke Architectural Modular',
    coverImage: STUDIO_CONFIG.images.modularKitchen,
    introduction:
      'A refined culinary hub uniting matte forest green lower cabinetry, warm walnut tall pantry towers, and a monolithic Calacatta waterfall island.',
    designConcept:
      'Designed around effortless Indian cooking workflows while remaining visually calm for entertaining, featuring backlit fluted glass crockery storage and concealed appliance garages.',
    moodboard: [
      { name: 'Forest Matte Lacquer', finish: 'Base Cabinetry', hex: '#1F3B30' },
      { name: 'Calacatta Gold', finish: 'Waterfall Island', hex: '#F7F4EE' },
      { name: 'Natural Walnut', finish: 'Tall Pantry Units', hex: '#4A3528' },
      { name: 'Satin Brass', finish: 'Tapware & Pulls', hex: '#C4A46D' },
    ],
    galleryImages: [
      { src: STUDIO_CONFIG.images.modularKitchen, caption: 'Waterfall marble island and fluted glass display', position: 'center center' },
      { src: STUDIO_CONFIG.images.materialsBoard, caption: 'Cabinet lacquer, stone, and hardware board', position: 'center center' },
    ],
    beforeAfterId: 'modular-kitchen',
  },
  {
    slug: 'serenity-boucle-suite',
    title: 'Serenity Bouclé Master Suite',
    categoryLabel: 'DEMO PROJECT · Elegant Bedrooms',
    filterTags: ['ALL', 'BEDROOM', 'RESIDENTIAL'],
    location: 'Kudasan, Gandhinagar',
    area: '580 sq. ft. Suite Concept',
    style: 'Soft Architectural Calm',
    coverImage: STUDIO_CONFIG.images.bedroomSuite,
    introduction:
      'A restorative master bedroom crafted around tactile softness—tall ivory bouclé panelling, dark walnut flutes, and sage cotton-linen bedding.',
    designConcept:
      'Layered indirect lighting replaces harsh overhead glare: warm perimeter ceiling coves paired with amber glass pendant globes create an intimate evening atmosphere.',
    moodboard: [
      { name: 'Ivory Bouclé', finish: 'Acoustic Headboard', hex: '#EFEAE0' },
      { name: 'Muted Sage', finish: 'Bedding & Accent Chair', hex: '#6E8272' },
      { name: 'Smoked Oak', finish: 'Herringbone Flooring', hex: '#6E503D' },
      { name: 'Champagne Gold', finish: 'Pendant Sconces', hex: '#D6BA8A' },
    ],
    galleryImages: [
      { src: STUDIO_CONFIG.images.bedroomSuite, caption: 'Master suite with fluted walnut backdrop', position: 'center center' },
      { src: STUDIO_CONFIG.images.materialsBoard, caption: 'Textile and timber specification samples', position: 'center center' },
    ],
    beforeAfterId: 'luxury-bedroom',
  },
  {
    slug: 'atelier-material-studio',
    title: 'Suyash Executive Studio & Lounge',
    categoryLabel: 'DEMO PROJECT · Commercial Interiors',
    filterTags: ['ALL', 'COMMERCIAL'],
    location: 'GIFT City Corridor, Gandhinagar',
    area: '2,100 sq. ft. Concept',
    style: 'Refined Hospitality Workspace',
    coverImage: STUDIO_CONFIG.images.materialsBoard,
    introduction:
      'An executive consultancy office and client hospitality suite anchored by natural stone, timber acoustics, and curated material storytelling.',
    designConcept:
      'Instead of sterile corporate cubicles, client touchpoints feel like a private architectural salon—encouraging unhurried conversations around tactile sample tables.',
    moodboard: [
      { name: 'Emerald Marble', finish: 'Reception Counter', hex: '#162A22' },
      { name: 'Limewash Ivory', finish: 'Gallery Walls', hex: '#F7F4EE' },
      { name: 'Walnut Veneer', finish: 'Acoustic Slats', hex: '#4A3528' },
      { name: 'Charcoal Bronze', finish: 'Partition Frames', hex: '#1E201E' },
    ],
    galleryImages: [
      { src: STUDIO_CONFIG.images.materialsBoard, caption: 'Studio material library & presentation palette', position: 'center center' },
      { src: STUDIO_CONFIG.images.heroLivingRoom, caption: 'Executive hospitality lounge concept', position: 'center center' },
    ],
    beforeAfterId: 'complete-home',
  },
  {
    slug: 'botanical-sky-apartment',
    title: 'Botanical Horizon 4BHK Apartment',
    categoryLabel: 'DEMO PROJECT · Modern Apartments',
    filterTags: ['ALL', 'RESIDENTIAL', 'LIVING ROOM'],
    location: 'Kudasan, Gandhinagar',
    area: '2,650 sq. ft. Concept',
    style: 'Modern Indian Contemporary',
    coverImage: STUDIO_CONFIG.images.heroLivingRoom,
    introduction:
      'Designed for multi-generational living in Gandhinagar, uniting fluid social areas with serene bedrooms and high-efficiency hidden storage.',
    designConcept:
      'Continuous pale travertine flooring visually expands the apartment footprint while warm walnut framing defines the living, dining, and pooja thresholds.',
    moodboard: [
      { name: 'Warm Ivory', finish: 'Base Wall Tone', hex: '#F7F4EE' },
      { name: 'Botanical Green', finish: 'Velvet Seating', hex: '#1F3B30' },
      { name: 'Walnut Grain', finish: 'Architectural Joinery', hex: '#4A3528' },
      { name: 'Antique Brass', finish: 'Hardware & Inlays', hex: '#C4A46D' },
    ],
    galleryImages: [
      { src: STUDIO_CONFIG.images.heroLivingRoom, caption: 'Sunlit apartment living zone', position: 'center center' },
      { src: STUDIO_CONFIG.images.modularKitchen, caption: 'Connected modular kitchen suite', position: 'center center' },
      { src: STUDIO_CONFIG.images.bedroomSuite, caption: 'Primary apartment bedroom', position: 'center center' },
    ],
    beforeAfterId: 'apartment-interior',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    description: "Understanding the client's vision and requirements.",
    deliverable: 'Site Brief & Lifestyle Discovery',
  },
  {
    number: '02',
    title: 'Space Planning',
    description: 'Planning functional and beautiful spaces.',
    deliverable: '2D Furniture & Circulation Layouts',
  },
  {
    number: '03',
    title: 'Concept & 3D Visualization',
    description: 'Presenting interior concepts and design previews.',
    deliverable: 'Photorealistic 3D Interior Renders',
  },
  {
    number: '04',
    title: 'Material Selection',
    description: 'Selecting suitable materials, finishes and colors.',
    deliverable: 'Curated Stone, Timber & Fabric Board',
  },
  {
    number: '05',
    title: 'Execution',
    description: 'Bringing the approved design to life.',
    deliverable: 'Working Drawings & Site Coordination',
  },
  {
    number: '06',
    title: 'Final Handover',
    description: 'Presenting the completed interior space.',
    deliverable: 'Styling, Walkthrough & Key Handover',
  },
];

export const WHY_CHOOSE_FEATURES: WhyChooseFeature[] = [
  {
    number: '01',
    title: 'Personalized Design Approach',
    description:
      'Every home and commercial space begins with your daily routines, cultural nuances, and personal sense of comfort—never a recycled template.',
  },
  {
    number: '02',
    title: 'Modern & Timeless Aesthetics',
    description:
      'We pair contemporary architectural lines with enduring natural stones, warm woods, and restrained proportions that age gracefully.',
  },
  {
    number: '03',
    title: 'Smart Space Utilization',
    description:
      'Thoughtful circulation, ergonomic kitchen layouts, and concealed storage ensure every square foot feels generous and purposeful.',
  },
  {
    number: '04',
    title: 'Quality-Focused Design',
    description:
      'We specify dependable hardware, moisture-conscious substrates, and honest finishes suited for Indian residential and commercial environments.',
  },
  {
    number: '05',
    title: 'Attention to Detail',
    description:
      'From shadow-gap ceiling joints and brass inlay alignment to switchboard placement and curtain pleat drops, small details define luxury.',
  },
  {
    number: '06',
    title: 'Complete Design Guidance',
    description:
      'Clear communication from initial concept moodboards through material curation and site coordination gives you confidence at every stage.',
  },
];

export const MATERIALS_SHOWCASE: MaterialShowcaseItem[] = [
  {
    id: 'marble',
    name: 'Premium Marble',
    originNote: 'Natural Stone · Honed & Polished',
    description: 'Emerald veined marble, Italian travertine, and Calacatta slabs for islands, flooring, and statement walls.',
    swatchKey: 'marble',
  },
  {
    id: 'wood',
    name: 'Natural Wood',
    originNote: 'Timber & Veneer · Fluted Profiles',
    description: 'Rich American walnut, warm Indian teak, and smoked oak flutes adding architectural warmth and acoustic softness.',
    swatchKey: 'wood',
  },
  {
    id: 'laminates',
    name: 'Luxury Laminates',
    originNote: 'Anti-Fingerprint Matte & Tactile',
    description: 'Ultra-matte zero-reflection laminates and fluted architectural panels engineered for kitchens and wardrobes.',
    swatchKey: 'laminate',
  },
  {
    id: 'wall-finishes',
    name: 'Textured Wall Finishes',
    originNote: 'Limewash · Micro-Cement · Stucco',
    description: 'Hand-troweled mineral limewash and subtle stone-dust plasters that capture natural daylight softly.',
    swatchKey: 'wall',
  },
  {
    id: 'fabrics',
    name: 'Premium Fabrics',
    originNote: 'Bouclé · Linen · Performance Velvet',
    description: 'Breathable Belgian-inspired linens, rich forest velvets, and tactile bouclé upholstery curated for Indian climates.',
    swatchKey: 'fabric',
  },
  {
    id: 'lighting',
    name: 'Decorative Lighting',
    originNote: 'Alabaster · Brass · Recessed Coves',
    description: 'Warm 2700K–3000K architectural coves, magnetic tracks, and sculptural brass-and-glass luminaires.',
    swatchKey: 'lighting',
  },
  {
    id: 'tiles',
    name: 'Modern Tiles',
    originNote: 'Large-Format Porcelain & Terrazzo',
    description: 'Seamless rectified stone-look porcelain slabs and handcrafted accent tiles for baths and terraces.',
    swatchKey: 'tile',
  },
  {
    id: 'hardware',
    name: 'Elegant Hardware',
    originNote: 'Brushed Brass · PVD Bronze',
    description: 'Precision soft-close channels, knurled champagne brass handles, and concealed hinges built for daily touch.',
    swatchKey: 'hardware',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 't1',
    clientName: 'Aarav & Meera Patel',
    projectType: '4BHK Residence Interior (Sample)',
    location: 'Kudasan, Gandhinagar',
    rating: 5,
    feedback:
      'We wanted a home that felt calm and uncluttered without losing warmth. The fluted walnut wall and travertine palette transformed how our family gathers every evening.',
  },
  {
    id: 't2',
    clientName: 'Dr. Siddharth Mehta',
    projectType: 'Contemporary Villa & Kitchen (Sample)',
    location: 'Raysan, Gandhinagar',
    rating: 5,
    feedback:
      'Every inch of our modular kitchen and double-height dining room was planned with clarity. Seeing the 3D concepts and material samples together made decisions effortless.',
  },
  {
    id: 't3',
    clientName: 'Nidhi & Rohan Shah',
    projectType: 'Boutique Office & Lounge (Sample)',
    location: 'Sargasan, Gandhinagar',
    rating: 5,
    feedback:
      'Clients immediately notice the lighting warmth and refined material detailing when they step into our studio. It communicates professionalism before a word is spoken.',
  },
];

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'ALL',
  'RESIDENTIAL',
  'COMMERCIAL',
  'KITCHEN',
  'BEDROOM',
  'LIVING ROOM',
];
