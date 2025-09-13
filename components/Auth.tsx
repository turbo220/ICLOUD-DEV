import React, { useState, FormEvent } from 'react';
import { useAuth } from '../contexts/AuthContext';

export const Auth: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const { login, register } = useAuth();
    const [error, setError] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError('');
        const formData = new FormData(e.currentTarget);
        const username = formData.get('username') as string;
        const password = formData.get('password') as string;

        if (isLogin) {
            if (!login(username, password)) {
                setError('Invalid username or password.');
            }
        } else {
            const email = formData.get('email') as string;
            const confirmPassword = formData.get('confirmPassword') as string;
            if (password !== confirmPassword) {
                setError("Passwords do not match.");
                return;
            }
            if (!register(username, email, password)) {
                setError('Registration failed. Username might be taken.');
            }
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-900 p-4">
            <div className="flex items-center space-x-3 mb-8">
                 <svg className="w-10 h-10 text-cyan-500 dark:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                iCloud Service <span className="text-cyan-500 dark:text-cyan-400">Dashboard</span>
                </h1>
            </div>

            <div className="w-full max-w-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl p-8">
                <h2 className="text-2xl font-bold text-center text-slate-800 dark:text-slate-200 mb-6">{isLogin ? 'Admin Login' : 'Create Account'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Username</label>
                        <input type="text" name="username" id="username" required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                    </div>
                    {!isLogin && (
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Email</label>
                            <input type="email" name="email" id="email" required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                        </div>
                    )}
                    <div>
                        <label htmlFor="password"className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Password</label>
                        <input type="password" name="password" id="password" required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                    </div>
                     {!isLogin && (
                        <div>
                            <label htmlFor="confirmPassword"className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">Confirm Password</label>
                            <input type="password" name="confirmPassword" id="confirmPassword" required className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                        </div>
                    )}
                    {error && <p className="text-sm text-red-500 dark:text-red-400">{error}</p>}
                    <div className="pt-2">
                         <button type="submit" className="w-full px-4 py-2 text-sm font-semibold text-white bg-cyan-600 rounded-md hover:bg-cyan-500 transition-colors">
                            {isLogin ? 'Login' : 'Register'}
                        </button>
                    </div>
                </form>
                <div className="text-center mt-6">
                    <button onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-sm text-cyan-500 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300">
                        {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
                    </button>
                </div>
            </div>
        </div>
    );
};