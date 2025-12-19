import React, { useState } from 'react';
import axios from 'axios';

const ReferralModal = ({ isOpen, onClose, user, onRedeemSuccess }) => {
    const [referralCode, setReferralCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);

    if (!isOpen) return null;

    const copyToClipboard = () => {
        navigator.clipboard.writeText(user.referralCode);
        setMessage('Referral code copied!');
        setTimeout(() => setMessage(null), 3000);
    };

    const handleRedeem = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setMessage(null);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5001/auth/redeem-referral',
                { referralCode },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setMessage(res.data.message);
            onRedeemSuccess(res.data.points);
            setReferralCode('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to redeem code');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl max-w-md w-full overflow-hidden relative animate-fade-in">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header */}
                <div className="p-6 bg-brand-50 border-b border-brand-100/50">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        <span className="text-2xl">✨</span> Invite Friends & Earn
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Give your friends 50 points when they sign up with your code. You get 50 points too!
                    </p>
                </div>

                <div className="p-6 space-y-6">
                    {/* Your Code Section */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Your Referral Code</label>
                        <div className="flex gap-2">
                            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-center font-mono text-lg font-bold text-brand-700 tracking-wider">
                                {user.referralCode || 'LOADING...'}
                            </div>
                            <button
                                onClick={copyToClipboard}
                                className="px-4 py-2 bg-purple-600 text-white font-medium rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 shadow-md shadow-purple-200"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                </svg>
                                Copy
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-white px-2 text-sm text-slate-400">OR</span>
                        </div>
                    </div>

                    {/* Redeem Section */}
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Have a code? Redeem it here</label>
                        <form onSubmit={handleRedeem} className="flex gap-2">
                            <input
                                type="text"
                                value={referralCode}
                                onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                                placeholder="ENTER CODE"
                                className="flex-1 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none uppercase placeholder:normal-case"
                                disabled={!!user.referredBy}
                            />
                            <button
                                type="submit"
                                disabled={loading || !referralCode || !!user.referredBy}
                                className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md shadow-indigo-200"
                            >
                                {loading ? '...' : 'Redeem'}
                            </button>
                        </form>
                        {user.referredBy && (
                            <p className="mt-2 text-xs text-green-600 font-medium flex items-center gap-1">
                                <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Referral code already redeemed
                            </p>
                        )}
                    </div>

                    {/* Messages */}
                    {message && (
                        <div className="p-3 bg-green-50 text-green-700 rounded-lg text-sm font-medium text-center animate-fade-in border border-green-100">
                            {message}
                        </div>
                    )}
                    {error && (
                        <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm font-medium text-center animate-fade-in border border-red-100">
                            {error}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ReferralModal;
