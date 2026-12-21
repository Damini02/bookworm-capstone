import axiosInstance from './axiosInstance';
import type { Order } from '../types';

export const listOrders = () =>
  axiosInstance.get<Order[]>('/orders');

export const getOrder = (id: number) =>
  axiosInstance.get<Order>(`/orders/${id}`);

export const placeOrder = (addressId: number, giftPointsToRedeem: number) =>
  axiosInstance.post<Order>('/orders', { addressId, giftPointsToRedeem });

export const payOrder = (
  orderId: number,
  cardHolderName: string,
  cardNumberMasked: string,
  paymentMethod: string
) =>
  axiosInstance.post<Order>(`/orders/${orderId}/pay`, {
    cardHolderName,
    cardNumberMasked,
    paymentMethod,
  });

export const cancelOrder = (id: number) =>
  axiosInstance.patch<Order>(`/orders/${id}/cancel`);
