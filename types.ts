export enum RequestStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  REJECTED = 'Rejected',
}

export enum DeviceCategory {
    IPHONE = 'iPhone',
    APPLE_WATCH = 'Apple Watch',
    MACBOOK = 'MacBook',
}

export enum PaymentMethod {
    VODAFONE_CASH = 'Vodafone Cash',
    USDT = 'USDT',
    ZEIN_CASH = 'Zein Cash',
}

export interface DevicePrice {
    category: DeviceCategory;
    model: string;
    priceEGP: number;
    priceUSD: number;
}

export interface UnlockRequest {
  id: string;
  model: string;
  imeiOrSn: string;
  contact: string;
  status: RequestStatus;
  receivedAt: string;
  lockScreenImg: string;
  hintIdImg: string;
  userId: string;
  userName: string;
  region: string;
  notes?: string;
  paymentMethod: PaymentMethod;
}

export type NewRequestData = Omit<UnlockRequest, 'id' | 'status' | 'receivedAt' | 'userId' | 'userName'>;

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'member';
}

export interface NotificationType {
  id: number;
  message: string;
  type: 'success' | 'error';
}