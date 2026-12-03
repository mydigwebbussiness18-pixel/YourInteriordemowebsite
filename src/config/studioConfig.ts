/**
 * Central Studio Configuration for SHAN INTERIOR
 * Update business details, social URLs, and image assets from this single file.
 */

export const STUDIO_CONFIG = {
  brandName: 'SHAN INTERIOR',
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
    // Configure official SHAN INTERIOR social URLs here when ready
    instagramUrl: '',
    pinterestUrl: '',
  },
  images: {
    heroLivingRoom: '/src/assets/images/hero_living_room_1796323296390.jpg',
    beforeBareLiving: '/src/assets/images/before_bare_living_1796323297950.jpg',
    bedroomSuite: '/src/assets/images/luxury_bedroom_suite_1796323298251.jpg',
    modularKitchen: '/src/assets/images/luxury_modular_kitchen_1796323299113.jpg',
    villaDining: '/src/assets/images/luxury_villa_dining_1796323299670.jpg',
    materialsBoard: '/src/assets/images/materials_luxury_collection_1796323300042.jpg',
  },
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello SHAN INTERIOR, I would like to discuss an interior design consultation.';
  const text = encodeURIComponent(message || defaultMsg);
  return `${STUDIO_CONFIG.whatsappBaseUrl}?text=${text}`;
}
