import axiosInstance from './axiosInstance';
import type { User, Address, GiftPoints } from '../types';

export const getProfile = () =>
  axiosInstance.get<User>('/users/me');

export const getAddresses = () =>
  axiosInstance.get<Address[]>('/users/me/addresses');

export const addAddress = (data: Omit<Address, 'id'>) =>
  axiosInstance.post<Address>('/users/me/addresses', data);

export const getGiftPoints = () =>
  axiosInstance.get<GiftPoints>('/users/me/gift-points');

export const getCategories = () =>
  axiosInstance.get<{ id: number; name: string; description?: string }[]>('/categories');
