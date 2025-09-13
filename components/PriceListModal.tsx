import React from 'react';
import type { DevicePrice } from '../types';
import { DeviceCategory } from '../types';

interface PriceListModalProps {
  isOpen: boolean;
  onClose: () => void;
  devicePrices: DevicePrice[];
}

const InfoSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div>
        <h3 className="text-xl font-semibold text-cyan-500 dark:text-cyan-400 mb-3 border-b-2 border-slate-300 dark:border-slate-700 pb-2">
            {title}
        </h3>
        <div className="space-y-2 text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-700/50 p-4 rounded-lg">
            {children}
        </div>
    </div>
);


const CategorySection: React.FC<{ title: string; items: DevicePrice[] }> = ({ title, items }) => (
    <div>
        <h3 className="text-xl font-semibold text-cyan-500 dark:text-cyan-400 mb-3 border-b-2 border-slate-300 dark:border-slate-700 pb-2">
            {title}
        </h3>
        <div className="space-y-2">
            {items.map((item) => (
                <div key={item.model} className="flex justify-between items-center p-3 bg-slate-200 dark:bg-slate-700/50 rounded-lg">
                    <span className="text-slate-700 dark:text-slate-300">{item.model}</span>
                    <div className="text-right">
                        <span className="font-semibold text-green-600 dark:text-green-400">{item.priceEGP.toLocaleString()} L.E</span>
                        <span className="text-slate-500 dark:text-slate-400 mx-1">/</span>
                        <span className="font-semibold text-yellow-600 dark:text-yellow-400">${item.priceUSD}</span>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export const PriceListModal: React.FC<PriceListModalProps> = ({ isOpen, onClose, devicePrices }) => {
  if (!isOpen) return null;

  const iPhones = devicePrices.filter(p => p.category === DeviceCategory.IPHONE);
  const watches = devicePrices.filter(p => p.category === DeviceCategory.APPLE_WATCH);
  const macbooks = devicePrices.filter(p => p.category === DeviceCategory.MACBOOK);

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4 transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-slate-100 dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-slate-300 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-slate-100/80 dark:bg-slate-800/80 backdrop-blur-sm p-5 border-b border-slate-300 dark:border-slate-700 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">📱⌚💻 Service Price List</h2>
          <button
            onClick={onClose}
            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-2xl"
          >
            &times;
          </button>
        </div>
        <div className="p-6 space-y-8">
            <InfoSection title="⏳ Service Time">
                <p>Estimated completion time: <strong>20-30 days</strong>.</p>
            </InfoSection>
             <InfoSection title="💳 Payment Methods">
                <ul className="list-disc list-inside space-y-1">
                    <li>USDT (TRC20)</li>
                    <li>Vodafone Cash</li>
                    <li>Zein Cash</li>
                </ul>
            </InfoSection>
            <CategorySection title="📱 iPhone Models" items={iPhones} />
            <CategorySection title="⌚ Apple Watch Models" items={watches} />
            <CategorySection title="💻 MacBook Models" items={macbooks} />
        </div>
      </div>
    </div>
  );
};