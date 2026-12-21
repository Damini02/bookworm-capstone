// Shared TypeScript interfaces for the bookstore frontend

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  name: string;
  email: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Author {
  id: number;
  name: string;
  bio?: string;
}

export interface Book {
  id: number;
  title: string;
  authorNames: string[];
  categoryName: string;
  price: number;
  coverImageUrl: string;
  averageRating: number;
  reviewCount: number;
  featured?: boolean;
  // Detail-only fields
  description?: string;
  isbn?: string;
  publishedYear?: number;
  language?: string;
  pages?: number;
  stock?: number;
}

export interface BookPage {
  content: Book[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
}

export interface Review {
  id: number;
  userId: number;
  userName: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface CartItem {
  id: number;
  book: Book;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Cart {
  id: number;
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

export interface Address {
  id: number;
  label?: string;
  recipientName: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderItem {
  id: number;
  book: Book;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Order {
  id: number;
  status: 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  totalAmount: number;
  giftPointsUsed: number;
  paymentMethod?: string;
  cardMasked?: string;
  createdAt: string;
  items: OrderItem[];
  deliveryAddress?: Address;
}

export interface GiftPoints {
  userId: number;
  balance: number;
  lifetimeEarned: number;
}
