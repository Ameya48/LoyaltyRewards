import React from 'react';

const RedemptionSuccessModal = ({ isOpen, onClose, reward, deliveryCode }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className="flex min-h-full items-center justify-center p-4">
                <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 animate-slide-up">
                    {/* Success Icon */}
                    <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 mb-6 animate-bounce">
                        <svg className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    {/* Title */}
                    <h3 className="text-3xl font-bold text-center text-slate-900 mb-2">
                        🎉 Congratulations!
                    </h3>

                    <p className="text-center text-slate-600 mb-6">
                        You've successfully redeemed your reward
                    </p>

                    {/* Reward Details */}
                    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl p-6 mb-6 border border-purple-100">
                        <div className="text-center mb-4">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 mb-3">
                                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 mb-1">
                                {reward?.title}
                            </h4>
                            <p className="text-sm text-slate-600">
                                {reward?.pointsRequired} points redeemed
                            </p>
                        </div>

                        {/* Delivery Code */}
                        {deliveryCode && (
                            <div className="bg-white rounded-xl p-4 border-2 border-dashed border-purple-300">
                                <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2 text-center">
                                    Your Delivery Code
                                </p>
                                <div className="flex items-center justify-between bg-slate-50 rounded-lg px-4 py-3">
                                    <code className="text-lg font-mono font-bold text-purple-700">
                                        {deliveryCode}
                                    </code>
                                    <button
                                        onClick={() => {
                                            navigator.clipboard.writeText(deliveryCode);
                                            alert('Code copied to clipboard!');
                                        }}
                                        className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
                                        title="Copy code"
                                    >
                                        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Info Message */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                        <div className="flex">
                            <svg className="h-5 w-5 text-blue-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                            </svg>
                            <p className="text-sm text-blue-800">
                                Check <span className="font-semibold">"My Rewards"</span> to view all your redeemed items and track delivery status.
                            </p>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                        >
                            Continue Shopping
                        </button>
                        <button
                            onClick={() => window.location.href = '/my-rewards'}
                            className="flex-1 px-6 py-3 bg-white text-purple-600 font-semibold rounded-xl border-2 border-purple-600 hover:bg-purple-50 transition-all duration-200"
                        >
                            View My Rewards
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RedemptionSuccessModal;
