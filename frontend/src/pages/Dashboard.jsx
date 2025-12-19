import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Background3D from '../components/Background3D';
import ReferralModal from '../components/ReferralModal';
import Leaderboard from './Leaderboard';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [streakData, setStreakData] = useState(null);
    const [checkInMessage, setCheckInMessage] = useState('');
    const [transactions, setTransactions] = useState([]);
    const [isReferralModalOpen, setIsReferralModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [userRes, historyRes, checkInRes] = await Promise.all([
                    api.get('/auth/me'),
                    api.get('/transactions/history'),
                    api.post('/gamification/check-in')
                ]);

                // Redirect merchants to their dashboard
                if (userRes.data.role === 'merchant') {
                    navigate('/merchant');
                    return;
                }

                // Redirect admins to their dashboard
                if (userRes.data.role === 'admin') {
                    navigate('/admin');
                    return;
                }
                setUser(userRes.data);
                setTransactions(historyRes.data);
                setStreakData({ current: checkInRes.data.streak });

                if (checkInRes.data.message && !checkInRes.data.message.includes('Already checked in')) {
                    setCheckInMessage(checkInRes.data.message);
                }
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const getTierBadgeColor = (tier) => {
        switch (tier) {
            case 'Gold': return 'bg-amber-100 text-amber-800';
            case 'Silver': return 'bg-slate-200 text-slate-800';
            default: return 'bg-orange-100 text-orange-800';
        }
    };

    useEffect(() => {
        if (!loading && !user) {
            navigate('/login');
        }
    }, [loading, user, navigate]);

    if (loading) return (
        <div className="flex justify-center items-center h-screen">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
        </div>
    );

    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8 pt-20">
            {/* Header with Welcome & Streak */}
            <div className="md:flex md:items-center md:justify-between">
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-bold leading-7 text-slate-900 sm:truncate sm:text-3xl sm:tracking-tight">
                        Hey {user.name} 👋
                    </h2>
                    {checkInMessage && (
                        <div className="mt-2 text-sm text-green-600 font-medium animate-pulse">
                            {checkInMessage}
                        </div>
                    )}
                </div>
                <div className="mt-4 flex md:ml-4 md:mt-0">
                    <div className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-orange-200 shadow-sm text-orange-700 font-bold">
                        <span>🔥</span>
                        <span>{streakData?.current || 0} Day Streak</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Stats & Actions (2 cols wide on large screens) */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {/* Points Card */}
                        <div className="bg-white/95 backdrop-blur-xl border border-white/60 shadow-lg overflow-hidden rounded-2xl relative p-6 animate-fade-in group hover:shadow-xl transition-all duration-200">
                            <dt className="truncate text-sm font-bold text-slate-600 uppercase tracking-wide">Total Points</dt>
                            <dd className="mt-2 text-4xl font-black text-brand-700 drop-shadow-sm">{user.points}</dd>
                            <div className="absolute top-1/2 -translate-y-1/2 right-6">
                                <img
                                    src="/coin_stack.png"
                                    alt="Coins"
                                    className="h-16 w-16 object-contain transform group-hover:scale-110 transition-transform duration-300"
                                />
                            </div>
                        </div>

                        {/* Tier Card */}
                        <div className="bg-gradient-to-br from-white via-stone-50 to-stone-100 border border-white/60 shadow-xl overflow-hidden rounded-2xl relative p-6 animate-fade-in group hover:shadow-2xl transition-all duration-300" style={{ animationDelay: '0.1s' }}>
                            <div className="relative z-10">
                                <dt className="truncate text-sm font-bold text-stone-500 uppercase tracking-wide">Current Status</dt>
                                <div className="mt-3 flex items-center">
                                    <span className={`inline-flex items-center rounded-full px-4 py-1 text-base font-bold shadow-sm ${getTierBadgeColor(user.tier)} ring-1 ring-inset ring-black/5`}>
                                        {user.tier} Member
                                    </span>
                                </div>
                                <p className="mt-4 text-xs text-stone-400 font-medium">
                                    Unlock more perks as you level up!
                                </p>
                            </div>

                            <div className="absolute top-1/2 -translate-y-1/2 right-4 transform group-hover:scale-110 transition-transform duration-500">
                                <div className="w-24 h-24 flex items-center justify-center">
                                    {user.tier === 'Gold' && (
                                        <img
                                            src="/gold_badge.png"
                                            alt="Gold Tier"
                                            className="w-full h-full object-contain drop-shadow-2xl"
                                        />
                                    )}
                                    {user.tier === 'Silver' && (
                                        <img
                                            src="/silver_badge.png"
                                            alt="Silver Tier"
                                            className="w-full h-full object-contain drop-shadow-2xl"
                                        />
                                    )}
                                    {user.tier === 'Bronze' && (
                                        <img
                                            src="/bronze_badge.png"
                                            alt="Bronze Tier"
                                            className="w-full h-full object-contain drop-shadow-2xl"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white/90 backdrop-blur-md border border-white/50 shadow-md rounded-2xl p-6">
                        <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4">Quick Earn</h3>
                        <div className="flex gap-4">
                            <button
                                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                                onClick={() => setIsReferralModalOpen(true)}
                            >
                                Invite & Earn (+50 pts)
                            </button>
                            <button
                                className="inline-flex items-center px-4 py-2 border border-brand-200 text-sm font-medium rounded-md text-brand-700 bg-brand-50 hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 transition-colors"
                            >
                                Share on Twitter (+20 pts)
                            </button>
                        </div>
                    </div>

                    {/* Transaction History */}
                    <div className="bg-white/90 backdrop-blur-md shadow rounded-2xl p-6 border border-white/50">
                        <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4">Transaction History</h3>
                        <div className="flow-root">
                            <ul className="-my-5 divide-y divide-gray-200">
                                {transactions.map((transaction) => (
                                    <li key={transaction._id} className="py-4">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-slate-900 truncate">
                                                    {transaction.description}
                                                </p>
                                                <p className="text-sm text-slate-500 truncate">
                                                    {new Date(transaction.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className={`inline-flex items-center text-sm font-semibold ${transaction.type === 'EARN' ? 'text-green-600' : 'text-red-600'}`}>
                                                {transaction.type === 'EARN' ? '+' : '-'}{transaction.points} pts
                                            </div>
                                        </div>
                                    </li>
                                ))}
                                {transactions.length === 0 && (
                                    <li className="py-4 text-center text-slate-500 text-sm">No transactions yet.</li>
                                )}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Right Column - Leaderboard */}
                <div className="space-y-8">
                    <Leaderboard />
                </div>
            </div>

            <ReferralModal
                isOpen={isReferralModalOpen}
                onClose={() => setIsReferralModalOpen(false)}
                user={user}
                onRedeemSuccess={(newPoints) => {
                    setUser(prev => ({ ...prev, points: newPoints, referredBy: 'redeemed' }));
                    // Ideally fetch transactions again here, but simple state update for now
                }}
            />
        </div>
    );
};

export default Dashboard;
