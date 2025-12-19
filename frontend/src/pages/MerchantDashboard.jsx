import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';

const MerchantDashboard = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMerchantData = async () => {
            try {
                // Check if user is merchant
                const userRes = await api.get('/auth/me');
                if (userRes.data.role !== 'merchant') {
                    alert('Access Denied: Merchant only area.');
                    navigate('/dashboard');
                    return;
                }
                setUser(userRes.data);

                const txRes = await api.get('/transactions/all');
                setTransactions(txRes.data);
            } catch (error) {
                console.error('Merchant access error:', error);
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };

        fetchMerchantData();
    }, [navigate]);

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-slate-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-indigo-200/20 rounded-full blur-3xl animate-blob"></div>
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] bg-purple-200/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
            </div>

            <Navbar />

            <main className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8 relative z-10 pt-24">
                <div className="md:flex md:items-center md:justify-between mb-8">
                    <div className="min-w-0 flex-1">
                        <h2 className="text-3xl font-bold leading-7 text-slate-900 sm:truncate sm:text-4xl sm:tracking-tight animate-slide-up">
                            Merchant Dashboard 🏪
                        </h2>
                        <p className="mt-2 text-lg text-slate-600 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                            Track global loyalty activity and user redemptions.
                        </p>
                    </div>
                    <div className="mt-4 flex md:ml-4 md:mt-0 animate-fade-in">
                        <span className="inline-flex items-center rounded-full bg-indigo-100 px-3 py-0.5 text-sm font-medium text-indigo-800">
                            Admin Access
                        </span>
                    </div>
                </div>

                {/* Stats Summary (Calculated from transactions) */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                    <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-200 px-4 py-5 sm:p-6">
                        <dt className="text-sm font-medium text-slate-500 truncate">Total Points Issued</dt>
                        <dd className="mt-1 text-3xl font-bold text-green-600">
                            {transactions.filter(t => t.type === 'EARN').reduce((acc, curr) => acc + curr.points, 0).toLocaleString()}
                        </dd>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-200 px-4 py-5 sm:p-6">
                        <dt className="text-sm font-medium text-slate-500 truncate">Total Points Redeemed</dt>
                        <dd className="mt-1 text-3xl font-bold text-red-600">
                            {transactions.filter(t => t.type === 'REDEEM').reduce((acc, curr) => acc + curr.points, 0).toLocaleString()}
                        </dd>
                    </div>
                    <div className="bg-white overflow-hidden shadow rounded-lg border border-slate-200 px-4 py-5 sm:p-6">
                        <dt className="text-sm font-medium text-slate-500 truncate">Total Transactions</dt>
                        <dd className="mt-1 text-3xl font-bold text-slate-900">
                            {transactions.length}
                        </dd>
                    </div>
                </div>

                {/* Transactions Table */}
                <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-slate-200 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                    <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/50">
                        <h3 className="text-lg font-medium leading-6 text-slate-900">Global Transaction Ledger</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">User</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Points</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {transactions.map((tx) => (
                                    <tr key={tx._id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                                                    {tx.userId?.name?.charAt(0) || '?'}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-slate-900">{tx.userId?.name || 'Unknown'}</div>
                                                    <div className="text-sm text-slate-500">{tx.userId?.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${tx.type === 'EARN' ? 'bg-green-100 text-green-800' :
                                                    tx.type === 'REDEEM' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {tx.type}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{tx.description}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${tx.type === 'EARN' ? 'text-green-600' : 'text-red-600'
                                            }`}>
                                            {tx.type === 'EARN' ? '+' : '-'}{tx.points}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                            {new Date(tx.createdAt).toLocaleDateString()} {new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default MerchantDashboard;
