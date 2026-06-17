export interface ApartmentType {
  id: string;
  name: string;
  tagline: string;
  description: string;
  pricePerNight: number;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  sizeSqm: number;
  imageUrl: string;
  amenities: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: 'interior' | 'exterior' | 'amenities';
  imageUrl: string;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  apartmentType: string;
  checkInDate: string;
  checkOutDate: string;
  guestsCount: number;
  inquiryType: 'short-term' | 'long-term' | 'investment';
  message: string;
}
