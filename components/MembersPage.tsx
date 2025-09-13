import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User } from '../types';

export const MembersPage: React.FC = () => {
  const { user, users } = useAuth();

  if (user?.role !== 'admin') {
    return (
      <div className="text-center py-16 px-6 bg-white dark:bg-slate-800 rounded-lg border border-red-500/50">
        <h2 className="text-2xl font-bold text-red-500">Access Denied</h2>
        <p className="text-slate-600 dark:text-slate-400 mt-2">
          You do not have permission to view this page.
        </p>
      </div>
    );
  }
  
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
      <div className="p-5 border-b border-slate-200 dark:border-slate-700">
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-200">
          Registered Members ({users.length})
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          List of all users with access to the dashboard.
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
          <thead className="text-xs text-slate-700 uppercase bg-slate-100 dark:text-slate-300 dark:bg-slate-700">
            <tr>
              <th scope="col" className="px-6 py-3">Username</th>
              <th scope="col" className="px-6 py-3">Email</th>
              <th scope="col" className="px-6 py-3">Role</th>
              <th scope="col" className="px-6 py-3 hidden sm:table-cell">User ID</th>
            </tr>
          </thead>
          <tbody>
            {users.map((member: User) => (
              <tr key={member.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                  {member.username}
                </td>
                <td className="px-6 py-4">{member.email}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    member.role === 'admin'
                      ? 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300'
                      : 'bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-300'
                  }`}>
                    {member.role}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono hidden sm:table-cell">{member.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
