// User types
export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
}

// Subscription types
export enum SubscriptionPlan {
  FREE = 'free',
  PRO = 'pro',
  TEAM = 'team',
}

export enum SubscriptionStatus {
  ACTIVE = 'active',
  PAST_DUE = 'past_due',
  CANCELED = 'canceled',
  TRIALING = 'trialing',
}

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  stripeSubscriptionId?: string;
  trialEndsAt?: Date;
  currentPeriodEnds?: Date;
}

// Template types
export interface CanvasLayer {
  id: string;
  type: 'text' | 'image' | 'background';
  order: number;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  opacity?: number;
  data: Record<string, any>;
}

export interface TemplateData {
  width: number;
  height: number;
  aspectRatio: string;
  layers: CanvasLayer[];
  backgroundColor?: string;
}

export interface Template {
  id: string;
  userId: string;
  projectId?: string;
  name: string;
  data: TemplateData;
  thumbnailUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Media types
export interface Media {
  id: string;
  userId: string;
  templateId?: string;
  url: string;
  publicId: string;
  mimeType: string;
  width: number;
  height: number;
  size: number;
  createdAt: Date;
}

// Export types
export enum ExportFormat {
  PNG = 'png',
  JPG = 'jpg',
  WEBP = 'webp',
  MP4 = 'mp4',
}

export enum ExportStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  READY = 'ready',
  FAILED = 'failed',
}

export interface Export {
  id: string;
  userId: string;
  templateId: string;
  format: ExportFormat;
  width: number;
  height: number;
  status: ExportStatus;
  resultUrl?: string;
  errorMessage?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Project types
export interface Project {
  id: string;
  userId: string;
  title: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

// AI types
export interface GenerateTextRequest {
  prompt: string;
  tone?: 'professional' | 'casual' | 'promotional' | 'informative';
  length?: 'short' | 'medium' | 'long';
}

export interface GenerateTextResponse {
  variants: string[];
}
