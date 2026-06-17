import { ApartmentType, GalleryItem } from './types';

import gymImg from './assets/images/gym.jpg';
import kitchenImg from './assets/images/kitchen.jpg';
import bedroomImg from './assets/images/bedroom.jpg';
import livingRoomImg from './assets/images/living_room.jpg';
import poolImg from './assets/images/pool.jpg';

export const APARTMENTS_DATA: ApartmentType[] = [
  {
    id: 'one-bedroom',
    name: 'Executive One-Bedroom Suite',
    tagline: 'Modern Elegance for Solo Executives & Couples',
    description: 'A finely curated urban sanctuary. Designed with high-contrast luxury details, a fully furnished state-of-the-art kitchenette, laundry suite, and private glass balcony overlooking the hills of Nyarutarama.',
    pricePerNight: 101,
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    sizeSqm: 68,
    imageUrl: kitchenImg, // Kitchen image (matches Picture 2)
    amenities: ['Fitted Kitchenette', 'Washing Machine', 'Smart TV', 'Private Balcony', 'Daily Housekeeping', 'High-Speed Wi-Fi']
  },
  {
    id: 'two-bedroom-executive',
    name: 'Two-Bedroom Executive Duplex',
    tagline: 'Spacious Family Living Overlooking the Golf Club',
    description: 'Featuring a spectacular architectural design. A double-height duplex showcasing a floating staircase, deep blue velvet lounge furniture, custom bay-window custom daybeds, dual master suites, and magnificent panoramic views of the Kigali Golf Course.',
    pricePerNight: 185,
    bedrooms: 2,
    bathrooms: 2.5,
    maxGuests: 4,
    sizeSqm: 142,
    imageUrl: livingRoomImg, // Living room (matches Picture 4)
    amenities: ['Duplex Floorplan', 'Floating Staircase', 'Panoramic Windows', 'Comfort Kitchen', 'Washing Machine', 'Private Balcony', '24h Dedicated Hosting']
  },
  {
    id: 'luxury-penthouse',
    name: 'Elizabeth Signature Penthouse',
    tagline: 'The Ultimate Kigali Pinnacle Suite',
    description: 'A masterpiece of premium architecture. Occupying the uppermost levels of the building, featuring a wrap-around sky terrace, custom design furniture, high-end marble bar, full-sized chef kitchen, and direct key-elevator entry.',
    pricePerNight: 290,
    bedrooms: 3,
    bathrooms: 3.5,
    maxGuests: 6,
    sizeSqm: 215,
    imageUrl: bedroomImg, // Bedroom view (matches Picture 3)
    amenities: ['Sky Terrace', 'Private In-unit Bar', 'Private Elevator Link', 'Professional Range Oven', 'Butler Service Available', 'Unmatched Golf Course Vistas']
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'exterior-view',
    title: 'The Elizabeth Residence Facade',
    description: 'A beautiful view of our modern multi-story residential building, highlighting our clean white architectural lines and beautifully landscaped grounds.',
    category: 'exterior',
    imageUrl: poolImg // Pool and exterior building photo
  },
  {
    id: 'pool-real',
    title: 'Our Pristine Pool & Sun Deck',
    description: 'The actual resort-style swimming pool, complete with premium sun loungers, large shade umbrellas, and our modern white minimalist architectural facade.',
    category: 'exterior',
    imageUrl: poolImg // Actual Pool with building
  },
  {
    id: 'living-staircase',
    title: 'Contemporary Duplex Living Room',
    description: 'The central living area of our executive duplexes, featuring a bespoke floating staircase, luxurious navy velvet sofa, blue ottoman, and designer lighting.',
    category: 'interior',
    imageUrl: livingRoomImg // Duplex Living
  },
  {
    id: 'bedroom-suite',
    title: 'Sumptuous Bedroom with Bay Window Daybed',
    description: 'A view of the executive bedroom suite, featuring an orange-accented platform bed frame, pristine white linens, and a custom daybed reading seat built into the bay window.',
    category: 'interior',
    imageUrl: bedroomImg // Bedroom
  },
  {
    id: 'kitchen-washing',
    title: 'High-End Kitchenette',
    description: 'Every suite has a fully equipped kitchenette featuring clean white cabinetry, laundry washing machine, gold-tint refrigerator, and toaster, with an adjacent dining space.',
    category: 'interior',
    imageUrl: kitchenImg // Kitchen with laundry
  },
  {
    id: 'wellness-gym',
    title: 'State-of-the-Art Wellness Gym',
    description: 'Our private gym fitted with professional treadmills, elliptical trainers, free weights, and cross-trainers overlooking the garden windows.',
    category: 'amenities',
    imageUrl: gymImg // Gym with treadmills
  }
];

export const GENERAL_AMENITIES = [
  {
    title: 'Infinity Swimming Pool',
    description: 'An azure private pool for short-term relaxation or standard athletic swimming laps, lined with premium lounge chairs.',
    icon: 'droplets'
  },
  {
    title: 'Bespoke Fitness Center',
    description: 'Equipped with professional treadmills, weights, and high-performance cross-training machinery for residents.',
    icon: 'activity'
  },
  {
    title: 'High-Security Enclave',
    description: '24/7 physical patrols, biometric access cards, fully gated compound, and state-of-the-art camera systems.',
    icon: 'shield'
  },
  {
    title: 'Breathtaking Golf Panoramas',
    description: 'Perched in Nyarutarama directly adjacent to the premier 18-hole Kigali Golf Course for lush green views.',
    icon: 'compass'
  },
  {
    title: 'Walkable Diplomatic Enclave',
    description: 'Steps away from the popular MTN Center, cozy local cafés, international schools, and safe walking lanes.',
    icon: 'map-pin'
  },
  {
    title: 'Short & Long-term Support',
    description: 'Flexible options for expatriate relocation contracts, transient business travelers, or real-estate wealth portfolios.',
    icon: 'key'
  }
];
