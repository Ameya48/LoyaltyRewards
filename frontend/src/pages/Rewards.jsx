import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import RedemptionSuccessModal from '../components/RedemptionSuccessModal';

// Function to get reward image based on title
const getRewardImage = (title) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('wallpaper')) return 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop';
    if (lowerTitle.includes('book') || lowerTitle.includes('e-book')) return 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop';
    if (lowerTitle.includes('premium') || lowerTitle.includes('subscription')) return 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=300&fit=crop';
    if (lowerTitle.includes('sticker')) return '/stickers_pack.jpg';
    if (lowerTitle.includes('bottle') || lowerTitle.includes('water')) return 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop';
    if (lowerTitle.includes('shirt') || lowerTitle.includes('t-shirt')) return '/squad_tshirt.png';
    if (lowerTitle.includes('coffee')) return 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&h=300&fit=crop';
    if (lowerTitle.includes('gift card') || lowerTitle.includes('amazon')) return 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=300&fit=crop';
    if (lowerTitle.includes('headphone')) return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop';
    if (lowerTitle.includes('concert') || lowerTitle.includes('vip')) return 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop';
    return null; // Return null for unmapped rewards
};

const Rewards = () => {
    const [rewards, setRewards] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [redeemedReward, setRedeemedReward] = useState(null);
    const [deliveryCode, setDeliveryCode] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [rewardsRes, userRes] = await Promise.all([
                    api.get('/rewards'),
                    api.get('/auth/me'),
                ]);

                // Redirect merchants to their dashboard
                if (userRes.data.role === 'merchant') {
                    console.log('Merchant detected, redirecting to /merchant');
                    navigate('/merchant', { replace: true });
                    return;
                }

                // Redirect admins to their dashboard
                if (userRes.data.role === 'admin') {
                    navigate('/admin', { replace: true });
                    return;
                }

                setRewards(rewardsRes.data);
                setUser(userRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const handleRedeem = async (rewardId) => {
        try {
            const response = await api.post(`/rewards/${rewardId}/redeem`);
            const { deliveryCode, reward, redemptionDetails } = response.data;

            // Show success modal instead of alert
            setRedeemedReward(reward);
            setDeliveryCode(deliveryCode);
            setShowSuccessModal(true);

            // Refresh data to update points
            const [rewardsRes, userRes] = await Promise.all([
                api.get('/rewards'),
                api.get('/auth/me'),
            ]);
            setRewards(rewardsRes.data);
            setUser(userRes.data);
        } catch (error) {
            alert(error.response?.data?.message || 'Redemption failed');
        }
    };

    const userPoints = user?.points || 0;

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-8 pt-20">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl animate-slide-up drop-shadow-sm">
                    Available Rewards
                </h2>
                <p className="mt-4 text-xl text-slate-900 max-w-2xl mx-auto font-medium">
                    Redeem your hard-earned points for exclusive perks.
                </p>
                <div className="mt-6 inline-flex items-center rounded-full bg-stone-100 px-6 py-2 border border-stone-200 shadow-sm">
                    <span className="text-lg font-bold text-stone-700">Your Balance: <span className="text-slate-900 font-extrabold ml-1">{userPoints} pts</span></span>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20">
                    <p className="text-slate-500 text-lg animate-pulse">Loading amazing rewards...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {rewards.map((reward, idx) => (
                        <div
                            key={reward._id}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 group overflow-hidden animate-fade-in border border-stone-100"
                            style={{ animationDelay: `${idx * 0.1}s` }}
                        >
                            {/* Image Header */}
                            <div className="relative h-48 bg-gradient-to-br from-stone-100 via-amber-50 to-rose-50 overflow-hidden">
                                {getRewardImage(reward.title) ? (
                                    <img
                                        src={getRewardImage(reward.title)}
                                        alt={reward.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <svg className="w-24 h-24 text-stone-300 group-hover:text-stone-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                        </svg>
                                    </div>
                                )}
                                {/* Decorative overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent"></div>
                            </div>

                            {/* Card Content */}
                            <div className="p-6">
                                <div className="flex items-start justify-between mb-3">
                                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-stone-700 transition-colors line-clamp-2">
                                        {reward.title}
                                    </h3>
                                    <span className="ml-2 inline-flex items-center rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-800 ring-1 ring-inset ring-stone-200 whitespace-nowrap">
                                        {reward.pointsRequired} pts
                                    </span>
                                </div>

                                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                                    {reward.description}
                                </p>

                                {/* Redeem Button */}
                                <button
                                    onClick={() => handleRedeem(reward._id)}
                                    disabled={userPoints < reward.pointsRequired}
                                    className={`w-full flex justify-center py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 ${userPoints >= reward.pointsRequired
                                        ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                                        : 'bg-stone-100 text-stone-400 cursor-not-allowed border border-stone-200'
                                        }`}
                                >
                                    {userPoints >= reward.pointsRequired
                                        ? 'Redeem Reward'
                                        : `Need ${reward.pointsRequired - userPoints} more pts`
                                    }
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Redemption Success Modal */}
            <RedemptionSuccessModal
                isOpen={showSuccessModal}
                onClose={() => setShowSuccessModal(false)}
                reward={redeemedReward}
                deliveryCode={deliveryCode}
            />
        </div>
    );
};

export default Rewards;
