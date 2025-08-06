import React from 'react';
import { AlertCircle } from 'lucide-react';

interface NotificationProps {
  message: string;
  className?: string;
}

const Notification: React.FC<NotificationProps> = ({ message, className }) => (
  <div
    className={`fixed left-1/2 bottom-10 transform -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 bg-neutral-900 text-white rounded-full shadow-lg border border-red-500 ${className}`}
    style={{ minWidth: '300px', maxWidth: '90vw' }}
  >
    <AlertCircle className="text-red-500 w-6 h-6" />
    <span className="text-base font-medium">{message}</span>
  </div>
);

export default Notification;
