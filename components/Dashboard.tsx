import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { RequestCard } from './RequestCard';
import { MOCK_REQUESTS, DEVICE_PRICES } from '../constants';
import { UnlockRequest, RequestStatus, NewRequestData } from '../types';
import { AddRequestModal } from './AddRequestModal';
import { ImageViewerModal } from './ImageViewerModal';
import { PlusIcon } from './icons/PlusIcon';
import { useAuth } from '../contexts/AuthContext';
import { DashboardStats } from './DashboardStats';
import { useNotification } from '../contexts/NotificationContext';

const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: RequestStatus.PENDING, label: 'Pending' },
    { value: RequestStatus.IN_PROGRESS, label: 'In Progress' },
    { value: RequestStatus.COMPLETED, label: 'Completed' },
    { value: RequestStatus.REJECTED, label: 'Rejected' },
];

const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'status', label: 'By Status' },
];


export const Dashboard: React.FC = () => {
  const { user, users } = useAuth();
  const { addNotification } = useNotification();
  
  const [requests, setRequests] = useState<UnlockRequest[]>(() => {
    try {
        const savedRequests = localStorage.getItem('unlockRequests');
        if (savedRequests) {
            return JSON.parse(savedRequests);
        }
    } catch (error) {
        console.error("Could not parse requests from localStorage", error);
    }
    // For admin, load mock requests if local storage is empty. For members, start fresh.
    return user?.role === 'admin' ? MOCK_REQUESTS : [];
  });

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [userFilter, setUserFilter] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('newest');
  const [isAddModalOpen, setAddModalOpen] = useState(false);
  const [viewingImages, setViewingImages] = useState<{lock: string; hint: string} | null>(null);
  
  useEffect(() => {
    try {
        localStorage.setItem('unlockRequests', JSON.stringify(requests));
    } catch (error) {
        console.error("Could not save requests to localStorage", error);
    }
  }, [requests]);

  const handleStatusChange = useCallback((id: string, newStatus: RequestStatus) => {
    setRequests(prevRequests =>
      prevRequests.map(req =>
        req.id === id ? { ...req, status: newStatus } : req
      )
    );
    addNotification(`Request ${id} status updated to ${newStatus}.`, 'success');
  }, [addNotification]);

  const handleAddRequest = useCallback((newRequestData: NewRequestData) => {
    if (!user) return;
    const newRequest: UnlockRequest = {
        ...newRequestData,
        id: `REQ${Date.now()}`,
        status: RequestStatus.PENDING,
        receivedAt: new Date().toISOString(),
        userId: user.id,
        userName: user.username,
    };
    setRequests(prevRequests => [newRequest, ...prevRequests]);
    setAddModalOpen(false);
    addNotification(`New request ${newRequest.id} has been added.`, 'success');
  }, [user, addNotification]);

  const handleDeleteRequest = useCallback((id: string) => {
    if (user?.role !== 'admin') {
        addNotification("You don't have permission to delete requests.", 'error');
        return;
    }
    if (window.confirm('Are you sure you want to delete this request?')) {
        setRequests(prevRequests => prevRequests.filter(req => req.id !== id));
        addNotification(`Request ${id} has been deleted.`, 'success');
    }
  }, [user, addNotification]);
  
  const handleViewImages = useCallback((lockScreenImg: string, hintIdImg: string) => {
    setViewingImages({ lock: lockScreenImg, hint: hintIdImg });
  }, []);


  const filteredRequests = useMemo(() => {
    if (!user) return [];

    let userVisibleRequests = user.role === 'admin'
        ? requests
        : requests.filter(req => req.userId === user.id);
    
    if (user.role === 'admin' && userFilter !== 'All') {
        userVisibleRequests = userVisibleRequests.filter(req => req.userId === userFilter);
    }

    return userVisibleRequests
      .filter(req => statusFilter === 'All' || req.status === statusFilter)
      .filter(req => 
        req.imeiOrSn.toLowerCase().includes(searchTerm.toLowerCase()) || 
        req.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        req.contact.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .sort((a, b) => {
        switch(sortOrder) {
            case 'oldest':
                return new Date(a.receivedAt).getTime() - new Date(b.receivedAt).getTime();
            case 'status':
                return a.status.localeCompare(b.status);
            case 'newest':
            default:
                 return new Date(b.receivedAt).getTime() - new Date(a.receivedAt).getTime();
        }
      });
  }, [requests, statusFilter, userFilter, searchTerm, user, sortOrder]);
  
  const visibleRequests = user?.role === 'admin' ? requests : requests.filter(r => r.userId === user.id);

  if (!user) return null;

  return (
    <>
      <DashboardStats requests={visibleRequests} />

      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
          {user.role === 'admin' ? 'All Requests' : 'My Requests'} ({filteredRequests.length})
        </h2>
        <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap justify-end">
            <input 
                type="search" 
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full sm:w-auto px-3 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                aria-label="Search requests"
            />
            {user.role === 'admin' && (
                <select
                    value={userFilter}
                    onChange={(e) => setUserFilter(e.target.value)}
                    className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                    aria-label="Filter by user"
                >
                    <option value="All">All Users</option>
                    {users.map(u => (
                        <option key={u.id} value={u.id}>{u.username}</option>
                    ))}
                </select>
            )}
            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                aria-label="Filter by status"
            >
                {statusOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
             <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
                aria-label="Sort requests"
            >
                {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
            <button 
              onClick={() => setAddModalOpen(true)}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-cyan-600 rounded-md hover:bg-cyan-500 transition-colors duration-200"
              aria-label="Add new request"
            >
              <PlusIcon />
              Add Request
            </button>
        </div>
      </div>
      
      {filteredRequests.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRequests.map(request => (
            <RequestCard
              key={request.id}
              request={request}
              user={user}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteRequest}
              onViewImages={handleViewImages}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-medium text-slate-700 dark:text-slate-300">No requests found</h3>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Try adjusting your search or filter, or add a new request to get started.</p>
        </div>
      )}
      <AddRequestModal 
        isOpen={isAddModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAddRequest={handleAddRequest}
        devicePrices={DEVICE_PRICES}
      />
      <ImageViewerModal 
        isOpen={!!viewingImages}
        onClose={() => setViewingImages(null)}
        images={viewingImages}
      />
    </>
  );
};