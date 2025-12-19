import React, { useState, useEffect } from 'react';
import api from '../utils/api';

const Leaderboard = () => {
    const [leaders, setLeaders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const response = await api.get('/gamification/leaderboard');
                setLeaders(response.data);
            } catch (error) {
                console.error('Error fetching leaderboard:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaderboard();
    }, []);

    if (loading) {
        return <div className="animate-pulse h-64 bg-white/50 rounded-2xl"></div>;
    }

    return (
        <div className="bg-white/90 backdrop-blur-md border border-white/50 shadow-md rounded-2xl p-6">
            <h3 className="text-lg font-medium leading-6 text-slate-900 mb-4 flex items-center">
                <span className="mr-2">🏆</span> Top Earners
            </h3>
            <div className="overflow-x-auto">
                <table className="w-full divide-y divide-slate-100">
                    <thead>
                        <tr>
                            <th className="px-2 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Rank</th>
                            <th className="px-2 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">User</th>
                            <th className="px-2 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Lifetime Pts</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {leaders.map((leader, index) => (
                            <tr key={leader._id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-2 py-3 whitespace-nowrap text-sm text-slate-600">
                                    {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `#${index + 1}`}
                                </td>
                                <td className="px-2 py-3 whitespace-nowrap text-sm font-medium text-slate-900 max-w-[120px] truncate" title={leader.name}>
                                    {leader.name}
                                    <span className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${leader.tier === 'Gold' ? 'bg-amber-100 text-amber-800' :
                                        leader.tier === 'Silver' ? 'bg-slate-200 text-slate-700' :
                                            'bg-orange-100 text-orange-800'
                                        }`}>
                                        {leader.tier}
                                    </span>
                                </td>
                                <td className="px-2 py-3 whitespace-nowrap text-sm text-slate-600 text-right font-bold">
                                    {leader.totalEarned || leader.points}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leaderboard;
