import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [awardingPoints, setAwardingPoints] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [usersRes, userRes] = await Promise.all([
                    api.get('/admin/users'),
                    api.get('/auth/me'),
                ]);

                // Redirect non-admins
                if (userRes.data.role !== 'admin') {
                    navigate('/dashboard');
                    return;
                }

                setUsers(usersRes.data);
            } catch (error) {
                console.error('Error fetching data:', error);
                if (error.response?.status === 403) {
                    navigate('/dashboard');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const handleAwardPoints = async (userId) => {
        const points = parseInt(awardingPoints[userId] || 0);
        if (!points || points <= 0) {
            alert('Please enter a valid positive number');
            return;
        }

        try {
            const response = await api.post('/admin/award-points', {
                userId,
                points,
                description: `Admin awarded ${points} points`
            });

            alert(response.data.message);

            // Update user in list
            setUsers(users.map(u =>
                u._id === userId
                    ? { ...u, points: response.data.user.points, totalEarned: response.data.user.totalEarned, tier: response.data.user.tier }
                    : u
            ));

            // Clear input
            setAwardingPoints({ ...awardingPoints, [userId]: '' });
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to award points');
        }
    };

    const handleBanToggle = async (userId, currentBanStatus) => {
        const action = currentBanStatus ? 'unban' : 'ban';

        if (!window.confirm(`Are you sure you want to ${action} this user?`)) {
            return;
        }

        try {
            const response = await api.post(`/admin/${action}/${userId}`);
            alert(response.data.message);

            // Update user in list
            setUsers(users.map(u =>
                u._id === userId
                    ? { ...u, banned: !currentBanStatus }
                    : u
            ));
        } catch (error) {
            alert(error.response?.data?.message || `Failed to ${action} user`);
        }
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-pulse text-xl">Loading...</div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 pt-20">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
                <p className="text-slate-600">Manage users, award points, and moderate accounts</p>
            </div>

            {/* Search Bar */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            </div>

            {/* Users Table */}
            <div className="bg-white/90 backdrop-blur-md border border-white/50 shadow-lg rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">User</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Points</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Lifetime</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Tier</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Award Points</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {filteredUsers.map((user) => (
                                <tr key={user._id} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <div className="font-medium text-slate-900">{user.name}</div>
                                            <div className="text-sm text-slate-500">{user.email}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                                                user.role === 'merchant' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-green-100 text-green-800'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-slate-900 font-semibold">{user.points}</td>
                                    <td className="px-6 py-4 text-slate-900 font-semibold">{user.totalEarned}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.tier === 'Gold' ? 'bg-amber-100 text-amber-800' :
                                                user.tier === 'Silver' ? 'bg-slate-200 text-slate-700' :
                                                    'bg-orange-100 text-orange-800'
                                            }`}>
                                            {user.tier}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.banned ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                                            }`}>
                                            {user.banned ? 'Banned' : 'Active'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                min="1"
                                                placeholder="Points"
                                                value={awardingPoints[user._id] || ''}
                                                onChange={(e) => setAwardingPoints({ ...awardingPoints, [user._id]: e.target.value })}
                                                className="w-20 px-2 py-1 text-sm border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                            />
                                            <button
                                                onClick={() => handleAwardPoints(user._id)}
                                                className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 transition-colors"
                                            >
                                                Award
                                            </button>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        {user.role !== 'admin' && (
                                            <button
                                                onClick={() => handleBanToggle(user._id, user.banned)}
                                                className={`px-3 py-1 text-sm rounded transition-colors ${user.banned
                                                        ? 'bg-green-600 text-white hover:bg-green-700'
                                                        : 'bg-red-600 text-white hover:bg-red-700'
                                                    }`}
                                            >
                                                {user.banned ? 'Unban' : 'Ban'}
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {filteredUsers.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                    No users found matching your search.
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
