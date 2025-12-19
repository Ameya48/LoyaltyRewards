import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const MyRewards = () => {
    const [redeemedRewards, setRedeemedRewards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, pending, processing, delivered, completed
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRedeemedRewards = async () => {
            try {
                const userRes = await api.get('/auth/me');

                // Redirect merchants and admins
                if (userRes.data.role === 'merchant') {
                    navigate('/merchant', { replace: true });
                    return;
                }
                if (userRes.data.role === 'admin') {
                    navigate('/admin', { replace: true });
                    return;
                }

                const response = await api.get('/rewards/my-rewards');
                setRedeemedRewards(response.data.rewards || []);
            } catch (error) {
                console.error('Error fetching redeemed rewards:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRedeemedRewards();
    }, [navigate]);

    // Filter rewards
    const filteredRewards = redeemedRewards.filter(reward => {
        const matchesFilter = filter === 'all' || reward.status === filter;
        const matchesSearch = reward.rewardTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            reward.rewardDescription?.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    // Status badge colors
    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'processing':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'delivered':
                return 'bg-green-100 text-green-800 border-green-200';
            case 'completed':
                return 'bg-slate-100 text-slate-700 border-slate-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    // Format date
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-8 pt-20">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl animate-slide-up drop-shadow-sm">
                    My Redeemed Rewards
                </h2>
                <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto font-medium">
                    Track your redeemed rewards and delivery status
                </p>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                {/* Search */}
                <div className="w-full sm:w-96">
                    <input
                        type="text"
                        placeholder="Search rewards..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-stone-300 text-stone-800 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all shadow-sm"
                    />
                </div>

                {/* Status Filter */}
                <div className="flex gap-2 flex-wrap justify-center">
                    {['all', 'pending', 'processing', 'delivered', 'completed'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${filter === status
                                ? 'bg-slate-900 text-white shadow-md'
                                : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-400'
                                }`}
                        >
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            {/* Loading State */}
            {loading ? (
                <div className="text-center py-20">
                    <p className="text-slate-500 text-lg animate-pulse">Loading your rewards...</p>
                </div>
            ) : filteredRewards.length === 0 ? (
                /* Empty State */
                <div className="text-center py-20">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 mb-4">
                        <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">No rewards found</h3>
                    <p className="text-slate-600 mb-6">
                        {searchTerm || filter !== 'all'
                            ? 'Try adjusting your filters or search term'
                            : 'Start redeeming rewards to see them here!'}
                    </p>
                    {!searchTerm && filter === 'all' && (
                        <button
                            onClick={() => navigate('/rewards')}
                            className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
                        >
                            Browse Rewards
                        </button>
                    )}
                </div>
            ) : (
                /* Rewards Grid */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRewards.map((reward, idx) => (
                        <div
                            key={reward._id}
                            className="bg-white border border-stone-100 shadow-lg rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 group animate-fade-in"
                            style={{ animationDelay: `${idx * 0.05}s` }}
                        >

                            <div className="space-y-4">
                                {/* Header */}
                                <div className="flex items-start justify-between">
                                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-stone-700 transition-colors flex-1">
                                        {reward.rewardTitle}
                                    </h3>
                                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(reward.status)}`}>
                                        {reward.status}
                                    </span>
                                </div>

                                {/* Description */}
                                <p className="text-sm text-slate-600 line-clamp-2">
                                    {reward.rewardDescription}
                                </p>

                                {/* Details */}
                                <div className="space-y-2 pt-2 border-t border-slate-100">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Points Spent:</span>
                                        <span className="font-bold text-stone-800">{reward.pointsSpent} pts</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500">Redeemed:</span>
                                        <span className="font-medium text-slate-700">{formatDate(reward.redeemedAt)}</span>
                                    </div>
                                </div>

                                {/* Delivery Code */}
                                {reward.deliveryCode && (
                                    <div className="bg-stone-50 rounded-lg p-3 border border-stone-200">
                                        <p className="text-xs font-medium text-slate-600 mb-1">Delivery Code:</p>
                                        <div className="flex items-center justify-between">
                                            <code className="text-sm font-mono font-bold text-stone-800">
                                                {reward.deliveryCode}
                                            </code>
                                            <button
                                                onClick={() => {
                                                    navigator.clipboard.writeText(reward.deliveryCode);
                                                    alert('Code copied to clipboard!');
                                                }}
                                                className="p-1.5 hover:bg-white rounded transition-colors"
                                                title="Copy code"
                                            >
                                                <svg className="w-4 h-4 text-stone-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Tracking Info */}
                                {reward.trackingInfo && (
                                    <div className="bg-blue-50 rounded-lg p-3 border border-blue-100">
                                        <p className="text-xs font-medium text-slate-600 mb-1">Tracking Info:</p>
                                        <p className="text-sm font-medium text-blue-700">{reward.trackingInfo}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Summary */}
            {!loading && filteredRewards.length > 0 && (
                <div className="text-center pt-4">
                    <p className="text-sm text-slate-500">
                        Showing {filteredRewards.length} of {redeemedRewards.length} reward{redeemedRewards.length !== 1 ? 's' : ''}
                    </p>
                </div>
            )}
        </div>
    );
};

export default MyRewards;
