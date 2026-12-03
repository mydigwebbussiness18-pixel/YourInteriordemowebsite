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
  imageScaleClass?: string;
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  afterImage: string;
  afterPosition?: string;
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
  imageClass?: string;
  featured?: boolean;
  introduction: string;
  designConcept: string;
  moodboard: { name: string; finish: string; hex: string }[];
  galleryImages: { src: string; caption: string; position?: string; imgClass?: string }[];
  beforeAfterId: string;
}

export type GalleryCategory =
  | 'All Works'
  | 'Living & Sofas'
  | 'Bedrooms & Beds'
  | 'Home Theater & Lighting'
  | 'Curtains & Blinds'
  | 'Wall Art & Decor'
  | 'Showroom & Craft';

export interface StudioGalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All Works'>;
  subtitle: string;
  image: string;
  cropClass?: string;
  featured?: boolean;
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

const P = STUDIO_CONFIG.studioPhotos;

export const DEMO_SERVICES: InteriorService[] = [
  {
    id: 'complete-home',
    number: '01',
    title: 'Complete Home Interior Design',
    shortTag: 'Residential Turnkey',
    description:
      'End-to-end spatial planning, bespoke millwork, custom upholstery, lighting design, and cohesive styling tailored to how your family lives every day.',
    deliverables: ['Layout Architecture', '3D Visuals', 'Custom Sofas & Beds', 'Turnkey Styling'],
    image: P.goldenDamaskLiving,
    imagePosition: 'center center',
  },
  {
    id: 'luxury-villa',
    number: '02',
    title: 'Luxury Villa Interior Design',
    shortTag: 'Bungalows & Villas',
    description:
      'Architectural interiors for expansive bungalows and villas featuring backlit wall panelling, natural stone flooring, and coordinated multi-room furnishings.',
    deliverables: ['Feature Wall Panelling', 'Grand Living Halls', 'Bespoke Drapery'],
    image: P.warmGoldFormalLiving,
    imagePosition: 'center center',
  },
  {
    id: 'apartment-interior',
    number: '03',
    title: 'Apartment Interior Design',
    shortTag: '3BHK & 4BHK Homes',
    description:
      'Smartly zoned contemporary apartment interiors that maximize daylight, seating comfort, concealed storage, and serene visual flow.',
    deliverables: ['Space Optimization', 'Modular Joinery', 'Acoustic & Light Balance'],
    image: P.charcoalOchreLounge,
    imagePosition: 'center center',
  },
  {
    id: 'living-room',
    number: '04',
    title: 'Living Room & Custom Sofas',
    shortTag: 'Bespoke Upholstery',
    description:
      'Tailor-made L-shaped sectionals, fluted velvet drawing-room sofas, feature wall treatments, and layered ambient lighting for warm hospitality.',
    deliverables: ['Custom L-Sectionals', 'Performance Velvets', 'Curated Soft Furnishings'],
    image: P.sageGreenSectional,
    imagePosition: 'center center',
  },
  {
    id: 'master-bedroom',
    number: '05',
    title: 'Master Bedroom & Sleep Studio',
    shortTag: 'Beds & Centuary Mattresses',
    description:
      'Restful private sanctuaries combining custom upholstered headboards, botanical wall murals, cove illumination, and orthopedic Centuary mattress comfort.',
    deliverables: ['Upholstered Headboards', 'Centuary Sleep Pairing', 'Botanical Wall Murals'],
    image: P.sunriseMuralBedroom,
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
    shortTag: 'Custom Carpentry',
    description:
      'Floor-to-ceiling CNC-detailed wardrobes, flush dressing consoles, internal organizers, and durable finishes built cleanly to site dimensions.',
    deliverables: ['CNC Patterned Shutters', 'Dressing Consoles', 'Custom Organizers'],
    image: P.brickWardrobeBedroom,
    imagePosition: 'left center',
  },
  {
    id: 'false-ceiling-lighting',
    number: '08',
    title: 'Home Theater, Ceiling & Lighting',
    shortTag: 'Acoustic & Architectural LED',
    description:
      'Sculpted gypsum profiles, linear LED wall washes, acoustic fabric panelling, and immersive home cinema lounges engineered for mood and clarity.',
    deliverables: ['Home Cinema Acoustics', 'Linear Cove Lighting', 'Profile Recessed LEDs'],
    image: P.acousticHomeTheater,
    imagePosition: 'center center',
  },
  {
    id: 'tv-unit-furniture',
    number: '09',
    title: 'Curtains, Blinds & Soft Furnishings',
    shortTag: 'Window Architecture',
    description:
      'Full-height ripple-fold wave curtains, curved sheer partitions, Roman blinds, and coordinated drapery hardware tailored to every window.',
    deliverables: ['Wave-Pleat Drapery', 'Curved Sheer Tracks', 'Roman & Roller Blinds'],
    image: P.curvedSheerDrapery,
    imagePosition: 'center center',
  },
  {
    id: 'office-commercial',
    number: '10',
    title: 'Office & Commercial Interiors',
    shortTag: 'Workspaces & Lounges',
    description:
      'Refined executive lounges, acoustic reception areas, and boutique commercial interiors engineered to reflect stature and daily comfort.',
    deliverables: ['Reception & Lounges', 'Acoustic Feature Walls', 'Brand Materiality'],
    image: P.blushVelvetJaali,
    imagePosition: 'center center',
  },
  {
    id: 'dining-room',
    number: '11',
    title: 'Wallpapers, Murals & 3D Wall Art',
    shortTag: 'Bespoke Surfaces',
    description:
      'Custom panoramic wall murals, textured geometric wallpapers, spiritual lotus-Om mandalas, and handcrafted 3D framed botanical wall installations.',
    deliverables: ['Panoramic Murals', '3D Spiritual Mandalas', 'Framed Relief Art'],
    image: P.omLotusMandalaWall,
    imagePosition: 'center center',
  },
  {
    id: 'turnkey-solutions',
    number: '12',
    title: 'Turnkey Interior Solutions',
    shortTag: 'Showroom to Handover',
    description:
      'Single-point design-to-execution stewardship from our Kudasan showroom—covering upholstery, carpentry, drapery, mattresses, and final handover.',
    deliverables: ['Showroom Material Review', 'Site Quality Checks', 'Scheduled Handover'],
    image: P.terracottaIvoryBed,
    imagePosition: 'center center',
  },
];

export const BEFORE_AFTER_ITEMS: BeforeAfterItem[] = [
  {
    id: 'luxury-bedroom',
    title: 'Luxury Bedroom Transformation',
    category: 'DEMO PROJECT · Master Suite',
    location: 'Sargasan, Gandhinagar (Concept)',
    summary:
      'Bare plastered walls and exposed conduit chases transformed into a tranquil suite with bouclé panelling, cove lighting, and warm oak flooring.',
    afterImage: P.sunriseBedroomCurtains,
    afterPosition: 'center 58%',
    shellPreset: 'bedroom',
    scopeNotes: ['Upholstered Bouclé Headboard', 'Warm Cove False Ceiling', 'Brass Pendant Sconces'],
  },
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
    slug: 'acoustic-home-theater-lounge',
    title: 'Private Acoustic Cinema & Lounge',
    categoryLabel: 'STUDIO REALIZATION · Home Theater & Lighting',
    filterTags: ['ALL', 'COMMERCIAL', 'LIVING ROOM'],
    location: 'Gandhinagar Residence',
    area: 'Private Media Suite',
    style: 'Architectural Acoustic Luxury',
    coverImage: P.acousticHomeTheater,
    featured: true,
    introduction:
      'A dedicated private cinema and entertainment lounge engineered by SHAN INTERIOR with charcoal acoustic wall cladding, recessed vertical warm LED strips, and deep U-shaped tiered lounge seating.',
    designConcept:
      'Stepped gypsum ceiling baffles conceal linear ambient lighting while vertical gold LED ribs create rhythmic architectural perspective toward the acoustic feature wall.',
    moodboard: [
      { name: 'Charcoal Acoustic Felt', finish: 'Wall Paneling', hex: '#2B2C2A' },
      { name: 'Slate Performance Leatherette', finish: 'U-Shaped Lounge', hex: '#4E5052' },
      { name: 'Warm Linear LED', finish: '2700K Vertical Channels', hex: '#E4B76B' },
      { name: 'Ochre Accent Cushions', finish: 'Velvet Contrast', hex: '#D49B2A' },
    ],
    galleryImages: [
      { src: P.acousticHomeTheater, caption: 'Vertical warm LED channels and tiered lounge sofa' },
      { src: P.charcoalOchreLounge, caption: 'Coordinated charcoal and ochre living lounge' },
      { src: P.sageGreenSectional, caption: 'Custom L-sectional craftsmanship detail' },
    ],
    beforeAfterId: 'living-room',
  },
  {
    slug: 'sunrise-blossom-master-suite',
    title: 'Sunrise Blossom Master Bedroom',
    categoryLabel: 'STUDIO REALIZATION · Master Bedroom & Drapery',
    filterTags: ['ALL', 'BEDROOM', 'RESIDENTIAL'],
    location: 'Gandhinagar Residence',
    area: 'Master Suite & Dressing',
    style: 'Warm Botanical Contemporary',
    coverImage: P.sunriseMuralBedroom,
    introduction:
      'A serene master suite anchored by a custom fluted champagne-beige upholstered headboard framed in warm teak, set against a panoramic sunrise cherry-blossom wall mural.',
    designConcept:
      'Full-height wave-pleated champagne drapery softens the perimeter daylight while recessed cove illumination casts an inviting glow across the bespoke bed.',
    moodboard: [
      { name: 'Champagne Suede', finish: 'Fluted Vertical Headboard', hex: '#D4C3AD' },
      { name: 'Warm Teak Frame', finish: 'Bed & Side Tables', hex: '#946239' },
      { name: 'Apricot Sunrise Mural', finish: 'Custom Wall Finish', hex: '#DFB68E' },
      { name: 'Ivory Silk Linen', finish: 'Layered Bedding', hex: '#F4EDE2' },
    ],
    galleryImages: [
      { src: P.sunriseMuralBedroom, caption: 'Fluted headboard and custom sunrise wall mural' },
      { src: P.sunriseBedroomCurtains, caption: 'Full-height wave curtains and cove lighting' },
      { src: P.beigeWaveCurtains, caption: 'Coordinated ripple-fold drapery detailing' },
    ],
    beforeAfterId: 'luxury-bedroom',
  },
  {
    slug: 'golden-damask-villa-living',
    title: 'Backlit Wood & Damask Villa Hall',
    categoryLabel: 'STUDIO REALIZATION · Luxury Villa Living',
    filterTags: ['ALL', 'RESIDENTIAL', 'LIVING ROOM'],
    location: 'Gandhinagar Villa',
    area: 'Grand Drawing Hall',
    style: 'Contemporary Warm Heritage',
    coverImage: P.goldenDamaskLiving,
    introduction:
      'A stately villa living room highlighted by an illuminated warm-wood framed damask feature panel and tailored three-piece golden-tan velvet sofa seating.',
    designConcept:
      'Perimeter warm cove backlighting turns the central wallpaper wall into a luminous focal canvas, balanced by natural stone flooring and sleek chrome-legged seating.',
    moodboard: [
      { name: 'Golden Ochre Velvet', finish: 'Custom Sofa Upholstery', hex: '#A98344' },
      { name: 'Honey Teak Veneer', finish: 'Backlit Wall Framing', hex: '#7A461F' },
      { name: 'Ivory Damask', finish: 'Illuminated Wall Feature', hex: '#EAE0CD' },
      { name: 'Granite & Chrome', finish: 'Staircase & Hardware', hex: '#383A3B' },
    ],
    galleryImages: [
      { src: P.goldenDamaskLiving, caption: 'Backlit feature wall and three-side lounge seating' },
      { src: P.warmGoldFormalLiving, caption: 'Formal drawing room with timber false ceiling' },
      { src: P.omLotusMandalaWall, caption: 'Adjacent spiritual Om & lotus wall sculpture' },
    ],
    beforeAfterId: 'complete-home',
  },
  {
    slug: 'sienna-ivory-signature-suite',
    title: 'Sienna & Ivory Signature Bedroom',
    categoryLabel: 'STUDIO REALIZATION · Bespoke Bed & Wall Cladding',
    filterTags: ['ALL', 'BEDROOM', 'RESIDENTIAL'],
    location: 'Gandhinagar Residence',
    area: 'Primary Bedroom',
    style: 'Tailored Modern Luxury',
    coverImage: P.terracottaIvoryBed,
    introduction:
      'A bold architectural master bed featuring winged terracotta-sienna leatherette framing and recessed ivory panels against onyx-veined marble and fluted walnut cladding.',
    designConcept:
      'Asymmetric material zoning—combining marbled stone panels behind the bed with warm vertical wood slats—creates strong geometric balance beside fluted glass wardrobes.',
    moodboard: [
      { name: 'Burnt Sienna', finish: 'Winged Headboard', hex: '#C64C23' },
      { name: 'Warm Cream Leatherette', finish: 'Bed Frame & Panels', hex: '#E4D8C5' },
      { name: 'Onyx Veined Stone', finish: 'Feature Wall Panel', hex: '#D6C6B1' },
      { name: 'Fluted Walnut', finish: 'Side Wall Cladding', hex: '#734420' },
    ],
    galleryImages: [
      { src: P.terracottaIvoryBed, caption: 'Custom winged headboard with fluted wood and marble' },
      { src: P.brickWardrobeBedroom, caption: 'CNC-routed wardrobe and brick accent guest room' },
      { src: P.curvedSheerDrapery, caption: 'Curved sheer partition drapery' },
    ],
    beforeAfterId: 'luxury-bedroom',
  },
  {
    slug: 'sage-emerald-residence-lounge',
    title: 'Sage Green Architectural Living Lounge',
    categoryLabel: 'STUDIO REALIZATION · Living Room & Custom Sofa',
    filterTags: ['ALL', 'RESIDENTIAL', 'LIVING ROOM'],
    location: 'Kudasan, Gandhinagar',
    area: 'Apartment Living Room',
    style: 'Crisp Minimalist Comfort',
    coverImage: P.sageGreenSectional,
    introduction:
      'A clean-lined contemporary living space built around an expansive bespoke sage-green L-shaped sectional sofa, polished Italian-look marble flooring, and warm recessed ceiling coves.',
    designConcept:
      'Low-profile tailored cushions and recessed stainless legs keep the large-format room feeling airy while maximizing family seating capacity.',
    moodboard: [
      { name: 'Botanical Sage', finish: 'Tailored Sofa Fabric', hex: '#4F6755' },
      { name: 'Soft Warm White', finish: 'Wall & Ceiling Paint', hex: '#DEDCD7' },
      { name: 'Polished Marble', finish: 'Flooring Slab', hex: '#EBE8E2' },
      { name: 'Teak Window Trim', finish: 'Perimeter Wood', hex: '#7A5130' },
    ],
    galleryImages: [
      { src: P.sageGreenSectional, caption: 'Custom sage green sectional in sunlit living room' },
      { src: P.blushVelvetJaali, caption: 'Dust-rose fluted sofa and CNC jaali room divider' },
      { src: P.crimsonCreamLounge, caption: 'Dual-tone formal lounge with accent ottomans' },
    ],
    beforeAfterId: 'apartment-interior',
  },
  {
    slug: 'emerald-calacatta-kitchen',
    title: 'Emerald & Calacatta Culinary Studio',
    categoryLabel: 'DEMO CONCEPT · Modular Kitchens',
    filterTags: ['ALL', 'KITCHEN', 'RESIDENTIAL'],
    location: 'Sargasan, Gandhinagar (Concept)',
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
      { src: STUDIO_CONFIG.images.modularKitchen, caption: 'Waterfall marble island and fluted glass display' },
      { src: STUDIO_CONFIG.images.materialsBoard, caption: 'Cabinet lacquer, stone, and hardware board' },
    ],
    beforeAfterId: 'modular-kitchen',
  },
];

export const STUDIO_GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Works',
  'Living & Sofas',
  'Bedrooms & Beds',
  'Home Theater & Lighting',
  'Curtains & Blinds',
  'Wall Art & Decor',
  'Showroom & Craft',
];

export const STUDIO_GALLERY_ITEMS: StudioGalleryItem[] = [
  {
    id: 'gal-home-theater',
    title: 'Acoustic Private Cinema Lounge',
    category: 'Home Theater & Lighting',
    subtitle: 'Vertical warm LED channels · Charcoal acoustic cladding · U-shaped seating',
    image: P.acousticHomeTheater,
    featured: true,
  },
  {
    id: 'gal-sunrise-bed-1',
    title: 'Sunrise Blossom Master Suite',
    category: 'Bedrooms & Beds',
    subtitle: 'Fluted champagne headboard · Custom botanical mural · Teak bed frame',
    image: P.sunriseMuralBedroom,
  },
  {
    id: 'gal-golden-damask',
    title: 'Backlit Damask & Teak Drawing Hall',
    category: 'Living & Sofas',
    subtitle: 'Illuminated wood-framed wallpaper · Three-side velvet seating',
    image: P.goldenDamaskLiving,
    featured: true,
  },
  {
    id: 'gal-terracotta-bed',
    title: 'Sienna Winged Luxury Bed',
    category: 'Bedrooms & Beds',
    subtitle: 'Dual-tone leatherette headboard · Onyx stone & fluted walnut wall',
    image: P.terracottaIvoryBed,
  },
  {
    id: 'gal-sage-sectional',
    title: 'Sage Botanical L-Sectional',
    category: 'Living & Sofas',
    subtitle: 'Custom corner upholstery · Warm cove ceiling · Marble floor',
    image: P.sageGreenSectional,
  },
  {
    id: 'gal-om-mandala',
    title: '3D Sculpted Om & Lotus Installation',
    category: 'Wall Art & Decor',
    subtitle: 'Multi-layered gold lotus relief · Floating walnut & white foyer console',
    image: P.omLotusMandalaWall,
  },
  {
    id: 'gal-charcoal-ochre',
    title: 'Charcoal & Ochre Family Lounge',
    category: 'Living & Sofas',
    subtitle: 'Dual sectional layout · Linear profile LED ceiling · Mustard cushions',
    image: P.charcoalOchreLounge,
  },
  {
    id: 'gal-blush-jaali',
    title: 'Blush Fluted Sofa & Jaali Partition',
    category: 'Living & Sofas',
    subtitle: 'Velvet fluted arms · Brass legs · Decorative CNC room divider',
    image: P.blushVelvetJaali,
    cropClass: 'scale-[1.06] object-[50%_45%]',
  },
  {
    id: 'gal-curved-sheer',
    title: 'Curved Sheer Architectural Drapery',
    category: 'Curtains & Blinds',
    subtitle: 'Custom curved ceiling track · Full-height ripple-fold sheer voile',
    image: P.curvedSheerDrapery,
  },
  {
    id: 'gal-wave-curtains',
    title: 'Tailored Beige Wave Curtains',
    category: 'Curtains & Blinds',
    subtitle: 'Floor-to-ceiling weighted pleats · Teak pelmet integration',
    image: P.beigeWaveCurtains,
    cropClass: 'scale-[1.10] object-[45%_42%]',
  },
  {
    id: 'gal-sunrise-curtains',
    title: 'Master Suite Drapery & Cove Lighting',
    category: 'Curtains & Blinds',
    subtitle: 'Coordinated ceiling cove illumination and champagne wave curtains',
    image: P.sunriseBedroomCurtains,
  },
  {
    id: 'gal-warm-formal',
    title: 'Warm Gold & Timber Ceiling Living Room',
    category: 'Living & Sofas',
    subtitle: 'Brocade-textured seating · Wooden coffered ceiling · Recessed downlights',
    image: P.warmGoldFormalLiving,
  },
  {
    id: 'gal-blossom-3d',
    title: '3D Cherry Blossom Wall Sculpture',
    category: 'Wall Art & Decor',
    subtitle: 'Handcrafted floral relief over geometric champagne wallpaper',
    image: P.blossomReliefWall,
  },
  {
    id: 'gal-framed-botanical',
    title: 'Framed Botanical 3D Branch Art',
    category: 'Wall Art & Decor',
    subtitle: 'Custom solid teak framing · Dimensional textile floral composition',
    image: P.framedBotanicalArt,
  },
  {
    id: 'gal-brick-wardrobe',
    title: 'CNC Wardrobe & Exposed Brick Bedroom',
    category: 'Bedrooms & Beds',
    subtitle: 'Geometric routed lilac shutters · Upholstered oval headboard',
    image: P.brickWardrobeBedroom,
  },
  {
    id: 'gal-crimson-cream',
    title: 'Crimson & Ivory Contrast Lounge',
    category: 'Living & Sofas',
    subtitle: 'Accent red loveseat & ottomans · Neutral main sofa · Charcoal drapes',
    image: P.crimsonCreamLounge,
  },
  {
    id: 'gal-teal-velvet',
    title: 'Teal Velvet Fluted Drawing Room',
    category: 'Living & Sofas',
    subtitle: 'Vertical-channel teal upholstery · Wood-finish false ceiling',
    image: P.tealPleatedSofa,
    cropClass: 'scale-[1.14] object-[50%_40%]',
  },
  {
    id: 'gal-blossom-lounger',
    title: 'Tufted Ivory Lounger & Mural Wall',
    category: 'Living & Sofas',
    subtitle: 'Button-tufted chaise lounger · Woven Roman blinds · Floral wall',
    image: P.blossomCreamLounger,
    cropClass: 'scale-[1.14] object-[62%_38%]',
  },
  {
    id: 'gal-walnut-grey-sofa',
    title: 'Botanical Walnut Wall & Grey Chaise',
    category: 'Showroom & Craft',
    subtitle: 'Custom hardwood sofa base · Textured botanical dark wall finish',
    image: P.walnutLeafGreySofa,
    cropClass: 'scale-[1.12] object-[55%_40%]',
  },
  {
    id: 'gal-ivory-ottoman',
    title: 'Cream Sectional & Dual Ottomans',
    category: 'Living & Sofas',
    subtitle: 'Wraparound corner lounge · Matching square footrest ottomans',
    image: P.ivoryOttomanSectional,
    cropClass: 'scale-[1.16] object-[50%_26%]',
  },
  {
    id: 'gal-showroom-front',
    title: 'SHAN INTERIOR Studio · Kudasan (Shop 63)',
    category: 'Showroom & Craft',
    subtitle: 'Suyash Solitaire Showroom & Authorized Centuary Mattresses Studio',
    image: P.showroomFront,
  },
  {
    id: 'gal-offerings-board',
    title: 'Signature Categories Showcase',
    category: 'Showroom & Craft',
    subtitle: 'Sofa Sets · Mattresses · Curtains & Blinds · Wallpaper & Decor',
    image: P.studioOfferingsGrid,
  },
  {
    id: 'gal-kids-bed',
    title: 'Custom Scalloped Headboard & Carpentry',
    category: 'Showroom & Craft',
    subtitle: 'On-site teak bed joinery and scalloped upholstered headboard finish',
    image: P.kidsScallopedBed,
  },
  {
    id: 'gal-site-sofa',
    title: 'On-Site Custom Sofa Installation',
    category: 'Showroom & Craft',
    subtitle: 'Two-tone chocolate and textured ivory L-sectional fitted to room corner',
    image: P.siteTwoToneSofa,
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
      'Thoughtful circulation, custom sectional sizing, and concealed storage ensure every square foot feels generous and purposeful.',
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
      'From shadow-gap ceiling joints and brass inlay alignment to curtain pleat drops and upholstery stitching, small details define luxury.',
  },
  {
    number: '06',
    title: 'Complete Design Guidance',
    description:
      'Clear communication from Kudasan showroom material curation through carpentry, furnishings, and handover gives you confidence at every stage.',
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
    originNote: 'Limewash · Murals · Textured Wallpaper',
    description: 'Hand-troweled mineral limewash, panoramic floral murals, and backlit geometric damask wall coverings.',
    swatchKey: 'wall',
  },
  {
    id: 'fabrics',
    name: 'Premium Fabrics',
    originNote: 'Velvet · Suede · Ripple-Fold Linen',
    description: 'Rich upholstery velvets, textured suedes, and flowing sheer wave curtains curated for Indian climates.',
    swatchKey: 'fabric',
  },
  {
    id: 'lighting',
    name: 'Decorative Lighting',
    originNote: 'Linear LED · Coves · Architectural Spots',
    description: 'Warm 2700K–3000K architectural coves, vertical LED channels, and sculptural statement luminaires.',
    swatchKey: 'lighting',
  },
  {
    id: 'tiles',
    name: 'Modern Tiles',
    originNote: 'Large-Format Porcelain & Granite',
    description: 'Seamless rectified stone-look porcelain slabs and natural granite finishes for residences and foyers.',
    swatchKey: 'tile',
  },
  {
    id: 'hardware',
    name: 'Elegant Hardware',
    originNote: 'Brushed Brass · PVD Bronze · Tracks',
    description: 'Precision soft-close channels, curved ceiling curtain tracks, and concealed joinery hardware built for daily touch.',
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
      'We wanted a home that felt calm and uncluttered without losing warmth. The custom sectional sofa and sunlit drapery transformed how our family gathers every evening.',
  },
  {
    id: 't2',
    clientName: 'Dr. Siddharth Mehta',
    projectType: 'Contemporary Villa & Media Lounge (Sample)',
    location: 'Raysan, Gandhinagar',
    rating: 5,
    feedback:
      'Every inch of our home theater and master suite was planned with clarity. Visiting the Kudasan showroom to finalize fabrics and mattresses made decisions effortless.',
  },
  {
    id: 't3',
    clientName: 'Nidhi & Rohan Shah',
    projectType: 'Drawing Room & Drapery Styling (Sample)',
    location: 'Sargasan, Gandhinagar',
    rating: 5,
    feedback:
      'Guests immediately notice the lighting warmth, wave curtains, and feature wall detailing when they step into our home.',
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
