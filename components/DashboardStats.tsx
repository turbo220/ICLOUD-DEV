import React, { useMemo } from 'react';
import { UnlockRequest, RequestStatus } from '../types';

interface DashboardStatsProps {
  requests: UnlockRequest[];
}

interface StatCardProps {
  label: string;
  value: number;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, colorClass }) => (
  <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
    <p className={`text-3xl font-bold ${colorClass}`}>{value}</p>
  </div>
);

export const DashboardStats: React.FC<DashboardStatsProps> = ({ requests }) => {

  const stats = useMemo(() => {
    return {
      total: requests.length,
      pending: requests.filter(r => r.status === RequestStatus.PENDING).length,
      inProgress: requests.filter(r => r.status === RequestStatus.IN_PROGRESS).length,
      completed: requests.filter(r => r.status === RequestStatus.COMPLETED).length,
    };
  }, [requests]);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <StatCard label="Total Requests" value={stats.total} colorClass="text-slate-700 dark:text-slate-200" />
      <StatCard label="Pending" value={stats.pending} colorClass="text-yellow-500 dark:text-yellow-400" />
      <StatCard label="In Progress" value={stats.inProgress} colorClass="text-blue-500 dark:text-blue-400" />
      <StatCard label="Completed" value={stats.completed} colorClass="text-green-500 dark:text-green-400" />
    </div>
  );
};
