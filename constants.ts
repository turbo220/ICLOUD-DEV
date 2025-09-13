import { DevicePrice, UnlockRequest, RequestStatus, DeviceCategory, PaymentMethod } from './types';

export const DEVICE_PRICES: DevicePrice[] = [
  // iPhones
  { category: DeviceCategory.IPHONE, model: "iPhone XR - XS Series", priceEGP: 5000, priceUSD: 100 },
  { category: DeviceCategory.IPHONE, model: "iPhone 11 series", priceEGP: 5500, priceUSD: 110 },
  { category: DeviceCategory.IPHONE, model: "iPhone 12 series", priceEGP: 6500, priceUSD: 130 },
  { category: DeviceCategory.IPHONE, model: "iPhone 13 series", priceEGP: 7000, priceUSD: 140 },
  { category: DeviceCategory.IPHONE, model: "iPhone 14 series", priceEGP: 7500, priceUSD: 150 },
  { category: DeviceCategory.IPHONE, model: "iPhone 15 series", priceEGP: 8000, priceUSD: 160 },
  { category: DeviceCategory.IPHONE, model: "iPhone 16 series", priceEGP: 9250, priceUSD: 185 },
  // Apple Watch
  { category: DeviceCategory.APPLE_WATCH, model: "Apple Watch Series 5/6/SE", priceEGP: 5000, priceUSD: 100 },
  { category: DeviceCategory.APPLE_WATCH, model: "Apple Watch Series 7/8", priceEGP: 6000, priceUSD: 120 },
  { category: DeviceCategory.APPLE_WATCH, model: "Apple Watch Series 9", priceEGP: 7500, priceUSD: 150 },
  { category: DeviceCategory.APPLE_WATCH, model: "Apple Watch Ultra (any model)", priceEGP: 9500, priceUSD: 190 },
  // MacBook
  { category: DeviceCategory.MACBOOK, model: "MacBook Air M1 2020", priceEGP: 8750, priceUSD: 175 },
  { category: DeviceCategory.MACBOOK, model: "MacBook Pro M2 2022", priceEGP: 9750, priceUSD: 195 },
  { category: DeviceCategory.MACBOOK, model: "MacBook Pro M3 2024", priceEGP: 10750, priceUSD: 215 },
];

const ADMIN_USER_ID = '1';
const ADMIN_USERNAME = 'admin';

export const MOCK_REQUESTS: UnlockRequest[] = [
  {
    id: 'REQ001',
    model: 'iPhone 14 Pro Max',
    imeiOrSn: '358799100123456',
    contact: '+201001234567',
    status: RequestStatus.PENDING,
    receivedAt: '2024-07-28T10:30:00Z',
    lockScreenImg: 'https://picsum.photos/seed/lock1/300/600',
    hintIdImg: 'https://picsum.photos/seed/hint1/300/600',
    userId: ADMIN_USER_ID,
    userName: ADMIN_USERNAME,
    region: 'الدول العربيه',
    paymentMethod: PaymentMethod.VODAFONE_CASH,
  },
  {
    id: 'REQ002',
    model: 'MacBook Pro M2 2022',
    imeiOrSn: 'C02G8R2JMD6M',
    contact: 'm.ahmed.tech',
    status: RequestStatus.IN_PROGRESS,
    receivedAt: '2024-07-15T15:00:00Z',
    lockScreenImg: 'https://picsum.photos/seed/lock2/600/400',
    hintIdImg: 'https://picsum.photos/seed/hint2/600/400',
    userId: ADMIN_USER_ID,
    userName: ADMIN_USERNAME,
    region: 'دول اتحاد اوروبا',
    paymentMethod: PaymentMethod.USDT,
  },
  {
    id: 'REQ003',
    model: 'Apple Watch Ultra',
    imeiOrSn: 'G99J4018P1J2',
    contact: '+201229876543',
    status: RequestStatus.COMPLETED,
    receivedAt: '2024-06-30T09:12:00Z',
    lockScreenImg: 'https://picsum.photos/seed/lock3/400/400',
    hintIdImg: 'https://picsum.photos/seed/hint3/400/400',
    userId: ADMIN_USER_ID,
    userName: ADMIN_USERNAME,
    region: 'الدول العربيه',
    paymentMethod: PaymentMethod.ZEIN_CASH,
  },
  {
    id: 'REQ004',
    model: 'iPhone 12 Mini',
    imeiOrSn: '353012118765432',
    contact: 'tech.support.eg',
    status: RequestStatus.REJECTED,
    receivedAt: '2024-07-05T18:45:00Z',
    lockScreenImg: 'https://picsum.photos/seed/lock4/300/600',
    hintIdImg: 'https://picsum.photos/seed/hint4/300/600',
    userId: ADMIN_USER_ID,
    userName: ADMIN_USERNAME,
    region: 'دول اتحاد اوروبا',
    paymentMethod: PaymentMethod.VODAFONE_CASH,
  },
];