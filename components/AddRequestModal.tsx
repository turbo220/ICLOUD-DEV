import React, { useState, FormEvent, useMemo, useCallback } from 'react';
import { NewRequestData, DevicePrice, DeviceCategory, PaymentMethod } from '../types';

interface AddRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddRequest: (data: NewRequestData) => void;
  devicePrices: DevicePrice[];
}

const initialFormData: NewRequestData = {
    model: '',
    imeiOrSn: '',
    contact: '',
    region: '',
    paymentMethod: PaymentMethod.VODAFONE_CASH,
    lockScreenImg: 'https://picsum.photos/seed/newlock/300/600',
    hintIdImg: 'https://picsum.photos/seed/newhint/300/600',
    notes: '',
};

export const AddRequestModal: React.FC<AddRequestModalProps> = ({ isOpen, onClose, onAddRequest, devicePrices }) => {
  const [formData, setFormData] = useState<NewRequestData>(initialFormData);
  const [selectedPrice, setSelectedPrice] = useState<DevicePrice | null>(null);

  const deviceOptions = useMemo(() => {
    return {
        [DeviceCategory.IPHONE]: devicePrices.filter(p => p.category === DeviceCategory.IPHONE),
        [DeviceCategory.APPLE_WATCH]: devicePrices.filter(p => p.category === DeviceCategory.APPLE_WATCH),
        [DeviceCategory.MACBOOK]: devicePrices.filter(p => p.category === DeviceCategory.MACBOOK),
    };
  }, [devicePrices]);
  
  const handleModelChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const model = e.target.value;
    setFormData(prev => ({ ...prev, model }));
    const priceInfo = devicePrices.find(p => p.model === model);
    setSelectedPrice(priceInfo || null);
  }, [devicePrices]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.model || !formData.imeiOrSn || !formData.contact || !formData.region) {
        alert('Please fill in all required fields: Model, IMEI/SN, Contact, and Region.');
        return;
    }
    onAddRequest(formData);
    setFormData(initialFormData);
    setSelectedPrice(null);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-request-title"
    >
      <div
        className="bg-slate-100 dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-lg border border-slate-300 dark:border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-300 dark:border-slate-700 flex justify-between items-center">
          <h2 id="add-request-title" className="text-xl font-bold text-slate-900 dark:text-white">📝 Add New Request</h2>
          <button
            onClick={onClose}
            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-2xl"
            aria-label="Close"
          >
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          <div>
            <label htmlFor="model" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Device Model</label>
            <select name="model" id="model" value={formData.model} onChange={handleModelChange} required className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition">
                <option value="" disabled>Select a model...</option>
                {Object.entries(deviceOptions).map(([category, devices]) => (
                    <optgroup label={category} key={category}>
                        {devices.map(device => (
                            <option key={device.model} value={device.model}>{device.model}</option>
                        ))}
                    </optgroup>
                ))}
            </select>
          </div>
          
          {selectedPrice && (
            <div className="p-3 bg-cyan-500/10 dark:bg-cyan-400/10 border border-cyan-500/20 rounded-md text-center">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Price: {selectedPrice.priceEGP.toLocaleString()} L.E / ${selectedPrice.priceUSD}
              </span>
            </div>
          )}

          <div>
            <label htmlFor="imeiOrSn" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">IMEI / SN (Required)</label>
            <input type="text" name="imeiOrSn" id="imeiOrSn" value={formData.imeiOrSn} onChange={handleChange} required placeholder="e.g., 358799100123456" className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
          </div>
           <div>
            <label htmlFor="region" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Region (التوجيه)</label>
            <select name="region" id="region" value={formData.region} onChange={handleChange} required className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition">
                <option value="" disabled>Select a region...</option>
                <option value="الدول العربيه">Arab Countries</option>
                <option value="دول اتحاد اوروبا">European Union</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Contact (WhatsApp/Messenger)</label>
            <input type="text" name="contact" id="contact" value={formData.contact} onChange={handleChange} required placeholder="e.g., +201001234567 or tech.support" className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
          </div>
           <div>
              <label htmlFor="paymentMethod" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Payment Method</label>
              <select name="paymentMethod" id="paymentMethod" value={formData.paymentMethod} onChange={handleChange} required className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition">
                  {Object.values(PaymentMethod).map(method => (
                      <option key={method} value={method}>{method}</option>
                  ))}
              </select>
            </div>
           <div>
            <label htmlFor="notes" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Notes for Client (Optional)</label>
            <textarea name="notes" id="notes" value={formData.notes || ''} onChange={handleChange} rows={2} placeholder="e.g., Client will pay upon completion." className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-semibold text-slate-800 dark:text-slate-300 bg-slate-300 dark:bg-slate-600 rounded-md hover:bg-slate-400 dark:hover:bg-slate-500 transition-colors">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-500 transition-colors">
              Add Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};