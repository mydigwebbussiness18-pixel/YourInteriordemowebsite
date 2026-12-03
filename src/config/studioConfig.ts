/**
 * Central Studio Configuration for SHAN INTERIOR
 * Update business details, social URLs, and image assets from this single file.
 */

export const STUDIO_CONFIG = {
  brandName: 'SHAN INTERIOR',
  brandLogo: '/assets/aistudio/image_060017a5.png',
  businessCategory: 'Interior Decorator / Interior Design Studio',
  tagline: 'Spaces That Inspire. Interiors That Belong.',
  locationShort: 'Kudasan, Gandhinagar',
  phoneDisplay: '+91 97241 99890',
  phoneHref: 'tel:+919724199890',
  whatsappNumber: '919724199890',
  whatsappBaseUrl: 'https://wa.me/919724199890',
  address:
    'Ground Floor, Suyash Solitaire, 63, Near Podar School, Kudasan, Gandhinagar, Gujarat 382421, India.',
  googleMapsUrl: 'https://maps.app.goo.gl/t5rT8YHi4GTe5Xau9',
  googleMapsEmbedQuery:
    'https://maps.google.com/maps?q=Suyash%20Solitaire%20Kudasan%20Gandhinagar%20Gujarat%20382421&t=&z=15&ie=UTF8&iwloc=&output=embed',
  workingHours: [
    { days: 'Monday to Saturday', hours: '9:30 AM – 8:30 PM' },
    { days: 'Sunday', hours: '10:00 AM – 9:00 PM' },
  ],
  socialLinks: {
    instagramUrl: 'https://www.instagram.com/_shan_interior_/',
    pinterestUrl: '',
  },
  founder: {
    name: 'Dilip Patel',
    role: 'Founder & Principal Interior Designer',
    instagramHandle: '@dilippatel3077',
    instagramUrl:
      'https://www.instagram.com/dilippatel3077?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==',
    photo: '/assets/aistudio/image_6b6fc55a.png',
    note: 'Personally overseeing spatial planning, material curation, custom upholstery craftsmanship, and turnkey handover across Gandhinagar and Ahmedabad.',
  },
  images: {
    heroLivingRoom: '/src/assets/images/hero_living_room_1796323296390.jpg',
    beforeBareLiving: '/src/assets/images/before_bare_living_1796323297950.jpg',
    bedroomSuite: '/src/assets/images/luxury_bedroom_suite_1796323298251.jpg',
    modularKitchen: '/src/assets/images/luxury_modular_kitchen_1796323299113.jpg',
    villaDining: '/src/assets/images/luxury_villa_dining_1796323299670.jpg',
    materialsBoard: '/src/assets/images/materials_luxury_collection_1796323300042.jpg',
  },
  studioPhotos: {
    // Real SHAN INTERIOR Showroom & Offerings
    showroomFront: '/assets/aistudio/image_029335df.png',
    studioOfferingsGrid: '/assets/aistudio/image_842513e2.png',

    // Real Living Rooms & Custom Sofas
    sageGreenSectional: '/assets/aistudio/image_b98dcd0a.png',
    goldenDamaskLiving: '/assets/aistudio/image_ebbe6beb.png',
    charcoalOchreLounge: '/assets/aistudio/image_2b182f37.png',
    blushVelvetJaali: '/assets/aistudio/image_b798ffe2.png',
    warmGoldFormalLiving: '/assets/aistudio/image_ba22be4d.png',
    crimsonCreamLounge: '/assets/aistudio/image_6c363dde.png',
    tealPleatedSofa: '/assets/aistudio/image_8a0132dc.png',
    blossomCreamLounger: '/assets/aistudio/image_a7a1ea96.png',
    walnutLeafGreySofa: '/assets/aistudio/image_aa468f1a.png',
    ivoryOttomanSectional: '/assets/aistudio/image_d525823c.png',
    siteTwoToneSofa: '/assets/aistudio/image_e923cbd6.png',

    // Real Home Theater & Architectural Lighting
    acousticHomeTheater: '/assets/aistudio/image_4b8f19e4.png',

    // Real Bedrooms, Custom Beds & Wardrobes
    sunriseMuralBedroom: '/assets/aistudio/image_1a13f9a1.png',
    sunriseBedroomCurtains: '/assets/aistudio/image_772ff240.png',
    terracottaIvoryBed: '/assets/aistudio/image_43226545.png',
    brickWardrobeBedroom: '/assets/aistudio/image_354249c3.png',
    kidsScallopedBed: '/assets/aistudio/image_4b242d76.png',

    // Real Curtains, Blinds & Soft Furnishings
    beigeWaveCurtains: '/assets/aistudio/image_a905f129.png',
    curvedSheerDrapery: '/assets/aistudio/image_a9b887f7.png',

    // Real Wall Art, Spiritual Murals & Decor
    omLotusMandalaWall: '/assets/aistudio/image_a8a05969.png',
    blossomReliefWall: '/assets/aistudio/image_122baceb.png',
    framedBotanicalArt: '/assets/aistudio/image_d873ed20.png',
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello SHAN INTERIOR, I would like to discuss an interior design consultation.';
  const text = encodeURIComponent(message || defaultMsg);
  return `${STUDIO_CONFIG.whatsappBaseUrl}?text=${text}`;
}
