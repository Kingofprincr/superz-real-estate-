export interface Property {
  id: string;
  name: string;
  price: number;
  currency: string;
  location: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  facing: string;
  mainImage: string;
  galleryImages: string[];
  status: 'Ready to Move' | 'Under Construction' | 'Newly Launched';
  verified: boolean;
  category: 'Villa' | 'Apartment' | 'Penthouse' | 'Estate';
  agentId: string;
  featured: boolean;
  amenities: string[];
  description: string;
  yearBuilt: number;
  views: number;
}

export interface Agent {
  id: string;
  name: string;
  title: string;
  email: string;
  phone: string;
  imageUrl: string;
  bio: string;
  rating: number;
  specialties: string[];
  isOnline: boolean;
  listingCount: number;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  readTime: string;
  date: string;
  author: string;
  imageUrl: string;
  tags: string[];
}

export interface Inquiry {
  id: string;
  propertyId?: string;
  propertyName?: string;
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  message?: string;
  status: 'pending' | 'scheduled' | 'contacted' | 'cancelled';
  agentId?: string;
  createdAt: string;
}

export interface UserSession {
  username: string;
  role: 'admin' | 'agent';
  name: string;
  email: string;
  avatar: string;
  agentId?: string;
}
