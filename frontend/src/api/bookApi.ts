import axiosInstance from './axiosInstance';
import type { Book, BookPage, Review } from '../types';

export interface BookListParams {
  search?: string;
  categoryId?: number;
  authorId?: number;
  featured?: boolean;
  sort?: string;
  page?: number;
  size?: number;
}

export const listBooks = (params: BookListParams) =>
  axiosInstance.get<BookPage>('/books', { params });

export const getBook = (id: number) =>
  axiosInstance.get<Book>(`/books/${id}`);

export const getRelatedBooks = (id: number) =>
  axiosInstance.get<Book[]>(`/books/${id}/related`);

export const getReviews = (bookId: number) =>
  axiosInstance.get<Review[]>(`/books/${bookId}/reviews`);

export const addReview = (bookId: number, rating: number, comment?: string) =>
  axiosInstance.post<Review>(`/books/${bookId}/reviews`, { rating, comment });
