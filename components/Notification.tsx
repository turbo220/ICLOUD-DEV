import React, { useEffect } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { NotificationType } from '../types';

const toastColors = {
  success: 'bg-green-500 border-green-600',
  error: 'bg-red-500 border-red-600',
};

const Toast: React.FC<{ notification: NotificationType; onDismiss: (id: number) => void }> = ({ notification, onDismiss }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onDismiss(notification.id);
        }, 5000); // Auto-dismiss after 5 seconds

        return () => clearTimeout(timer);
    }, [notification.id, onDismiss]);

    return (
        <div className={`w-full max-w-sm p-4 text-white rounded-lg shadow-lg border-b-4 ${toastColors[notification.type]} animate-fade-in-up`}>
            <p>{notification.message}</p>
        </div>
    );
};


export const Notification: React.FC = () => {
    const { notifications, removeNotification } = useNotification();

    return (
        <div className="fixed bottom-4 right-4 z-50 space-y-3">
            {notifications.map(notification => (
                <Toast 
                    key={notification.id} 
                    notification={notification} 
                    onDismiss={removeNotification}
                />
            ))}
        </div>
    );
};