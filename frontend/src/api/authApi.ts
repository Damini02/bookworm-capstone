import axiosInstance from './axiosInstance';
import type { AuthResponse } from '../types';

export const login = (email: string, password: string) =>
  axiosInstance.post<AuthResponse>('/auth/login', { email, password });

export const register = (name: string, email: string, password: string) =>
  axiosInstance.post<AuthResponse>('/auth/register', { name, email, password });
