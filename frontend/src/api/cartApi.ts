import axiosInstance from './axiosInstance';
import type { Cart } from '../types';

export const getCart = () =>
  axiosInstance.get<Cart>('/cart');

export const addToCart = (bookId: number, quantity: number) =>
  axiosInstance.post<Cart>('/cart/items', { bookId, quantity });

export const updateCartItem = (itemId: number, quantity: number) =>
  axiosInstance.put<Cart>(`/cart/items/${itemId}`, { quantity });

export const removeCartItem = (itemId: number) =>
  axiosInstance.delete<Cart>(`/cart/items/${itemId}`);

export const buyAgain = (orderId: number) =>
  axiosInstance.post<Cart>(`/cart/buy-again/${orderId}`);
