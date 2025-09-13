import React from 'react';
import { type UnlockRequest, RequestStatus, type User, PaymentMethod } from '../types';
import { ContactIcon } from './icons/ContactIcon';
import { KeyIcon } from './icons/KeyIcon';
import { StatusIcon } from './icons/StatusIcon';
import { TimeIcon } from './icons/TimeIcon';
import { TrashIcon } from './icons/TrashIcon';
import { UserIcon as SubmitterIcon } from './icons/UserIcon';
import { InfoIcon } from './icons/InfoIcon';
import { GlobeIcon } from './icons/GlobeIcon';
import { PaymentIcon } from './icons/PaymentIcon';


interface RequestCardProps {
  request: UnlockRequest;
  user: User;
  onStatusChange: (id: string, newStatus: RequestStatus) => void;
  onDelete: (id: string) => void;
  onViewImages: (lockScreenImg: string, hintIdImg: string) => void;
}

const statusStyles: { [key in RequestStatus]: { bg: string, text: string, ring: string } } = {
  [RequestStatus.PENDING]: { bg: 'bg-yellow-500/10', text: 'text-yellow-500 dark:text-yellow-400', ring: 'ring-yellow-500/20' },
  [RequestStatus.IN_PROGRESS]: { bg: 'bg-blue-500/10', text: 'text-blue-500 dark:text-blue-400', ring: 'ring-blue-500/20' },
  [RequestStatus.COMPLETED]: { bg: 'bg-green-500/10', text: 'text-green-500 dark:text-green-400', ring: 'ring-green-500/20' },
  [RequestStatus.REJECTED]: { bg: 'bg-red-500/10', text: 'text-red-500 dark:text-red-400', ring: 'ring-red-500/20' },
};

const getContactLink = (contact: string): string => {
    if (contact.startsWith('+')) {
        const number = contact.replace(/\D/g, '');
        return `https://wa.me/${number}`;
    }
    return `https://m.me/${contact}`;
}

const InfoRow: React.FC<{ icon: React.ReactNode; label: string; value: React.ReactNode; isCode?: boolean }> = ({ icon, label, value, isCode = false }) => (
    <div className="flex items-start space-x-3">
        <div className="text-slate-400 dark:text-slate-500 mt-0.5">{icon}</div>
        <div className="flex-1 min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
            {isCode ? (
                <p className="font-mono text-sm text-slate-800 dark:text-slate-200 bg-slate-200/50 dark:bg-slate-700/50 px-2 py-1 rounded-md inline-block break-words">{value}</p>
            ) : (
                <div className="text-sm text-slate-800 dark:text-slate-200 break-words">{value}</div>
            )}
        </div>
    </div>
);

const getUrgencyColor = (receivedAt: string): string => {
    const receivedDate = new Date(receivedAt);
    const now = new Date();
    const daysDiff = (now.getTime() - receivedDate.getTime()) / (1000 * 3600 * 24);

    if (daysDiff <= 10) return 'border-l-4 border-green-500'; // New
    if (daysDiff <= 20) return 'border-l-4 border-blue-500'; // Mid
    return 'border-l-4 border-red-500'; // Urgent
};

export const RequestCard: React.FC<RequestCardProps> = ({ request, user, onStatusChange, onDelete, onViewImages }) => {
  const { id, model, imeiOrSn, contact, status, receivedAt, lockScreenImg, hintIdImg, userName, notes, region, paymentMethod } = request;
  const currentStatusStyle = statusStyles[status];
  const contactLink = getContactLink(contact);
  const isAdmin = user.role === 'admin';
  const urgencyClass = getUrgencyColor(receivedAt);

  return (
    <div className={`bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-1 flex flex-col ${urgencyClass}`}>
      <div className="p-5 flex-grow">
        <div className="flex justify-between items-start gap-2">
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 break-words">{model}</h3>
            <span className={`flex-shrink-0 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${currentStatusStyle.bg} ${currentStatusStyle.text} ring-1 ring-inset ${currentStatusStyle.ring}`}>
                {status}
            </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-500 mb-4 font-mono">ID: {id}</p>

        <div className="space-y-4">
            <InfoRow icon={<KeyIcon />} label="IMEI / SN" value={imeiOrSn} isCode />
            <InfoRow icon={<ContactIcon />} label="Contact" value={contact} />
            <InfoRow icon={<GlobeIcon />} label="Region" value={region} />
            <InfoRow icon={<PaymentIcon />} label="Payment Method" value={paymentMethod} />
            <InfoRow icon={<TimeIcon />} label="Received At" value={new Date(receivedAt).toLocaleString()} />
            {isAdmin && userName !== user.username && <InfoRow icon={<SubmitterIcon />} label="Submitted By" value={userName} />}
            {notes && <InfoRow icon={<InfoIcon />} label="Notes for Client" value={notes} />}
        </div>
      </div>

      <div className="p-5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700">
         <h4 className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-3">Actions</h4>
         <div className="flex flex-col space-y-3">
            {isAdmin ? (
                <div className="relative flex items-center">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                        <StatusIcon />
                    </div>
                    <select
                        value={status}
                        onChange={(e) => onStatusChange(id, e.target.value as RequestStatus)}
                        className="w-full bg-slate-200 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600 rounded-md pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors appearance-none"
                        aria-label={`Current status: ${status}. Change status.`}
                    >
                        {Object.values(RequestStatus).map(s => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                </div>
            ) : (
                 <InfoRow 
                    icon={<StatusIcon />} 
                    label="Current Status" 
                    value={<span className={`font-medium ${currentStatusStyle.text}`}>{status}</span>}
                />
            )}
            <div className="grid grid-cols-2 gap-3">
                <a href={contactLink} target="_blank" rel="noopener noreferrer" className="w-full text-center px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-md hover:bg-green-500 transition-colors">
                    Reply
                </a>
                <button 
                  onClick={() => onViewImages(lockScreenImg, hintIdImg)}
                  className="w-full px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-500 transition-colors"
                >
                    View Images
                </button>
            </div>
             {isAdmin && (
                <button 
                    onClick={() => onDelete(id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-red-500 dark:text-red-400 bg-red-500/10 rounded-md hover:bg-red-500/20 hover:text-red-400 dark:hover:text-red-300 transition-colors"
                >
                    <TrashIcon /> Delete Request
                </button>
             )}
        </div>
      </div>
    </div>
  );
};