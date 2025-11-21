export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  shortDescription: string;
  price: number;
  duration: string;
  rating: number;
  reviews: number;
  provider: string;
  image: string;
  area: string;
  featured?: boolean;
  features?: string[]; // Features added by vendor
  vendorId?: string; // ID of vendor who created this service
}

export interface CartItem extends Service {
  quantity: number;
}

export type Category = {
  id: string;
  name: string;
  icon: string;
  count: number;
  commissionMargin?: number; // Commission percentage (e.g., 15 means 15%)
  isActive?: boolean; // Whether category is active
};

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'vendor' | 'customer' | 'admin';
  avatar?: string;
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  vendorId: string;
  serviceId: string;
  status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'rejected';
  details: string;
  attachments?: string[];
  proofs?: string[];
  createdAt: string;
  updatedAt: string;
  price: number;
}
