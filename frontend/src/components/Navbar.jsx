import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import api from '../utils/api';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const token = localStorage.getItem('token');
    const [userRole, setUserRole] = useState(null);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const fetchUserRole = async () => {
            if (token) {
                try {
                    const response = await api.get('/auth/me');
                    setUserRole(response.data.role);
                } catch (error) {
                    console.error('Error fetching user role:', error);
                }
            }
        };
        fetchUserRole();
    }, [token]);

    // Add scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed w-full z-50 top-0 transition-all duration-300 ${scrolled
            ? 'bg-[#D4C4B0] shadow-md border-b border-[#C4B4A0]'
            : 'bg-[#E5D5C1] border-b border-[#D4C4B0] shadow-sm'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="flex items-center space-x-3 group">
                            <div className="bg-white p-2.5 rounded-lg shadow-sm group-hover:shadow-md transition-all duration-200">
                                <svg className="h-6 w-6 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                                </svg>
                            </div>
                            <span className="text-2xl font-bold text-stone-800 group-hover:text-stone-700 transition-colors">
                                LoyaltyReward
                            </span>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex items-center space-x-2">
                        {token ? (
                            <>
                                {userRole === 'merchant' ? (
                                    <Link
                                        to="/merchant"
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/merchant')
                                            ? 'bg-white text-stone-900 shadow-sm'
                                            : 'text-stone-700 hover:bg-white/50 hover:text-stone-900'
                                            }`}
                                    >
                                        Merchant Dashboard
                                    </Link>
                                ) : userRole === 'admin' ? (
                                    <Link
                                        to="/admin"
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/admin')
                                            ? 'bg-white text-stone-900 shadow-sm'
                                            : 'text-stone-700 hover:bg-white/50 hover:text-stone-900'
                                            }`}
                                    >
                                        Admin Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            to="/dashboard"
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/dashboard')
                                                ? 'bg-white text-stone-900 shadow-sm'
                                                : 'text-stone-700 hover:bg-white/50 hover:text-stone-900'
                                                }`}
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            to="/rewards"
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/rewards')
                                                ? 'bg-white text-stone-900 shadow-sm'
                                                : 'text-stone-700 hover:bg-white/50 hover:text-stone-900'
                                                }`}
                                        >
                                            Rewards
                                        </Link>
                                        <Link
                                            to="/my-rewards"
                                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive('/my-rewards')
                                                ? 'bg-white text-stone-900 shadow-sm'
                                                : 'text-stone-700 hover:bg-white/50 hover:text-stone-900'
                                                }`}
                                        >
                                            My Rewards
                                        </Link>
                                    </>
                                )}
                                <button
                                    onClick={handleLogout}
                                    className="ml-2 px-5 py-2 rounded-lg text-sm font-medium text-white bg-stone-700 hover:bg-stone-800 shadow-sm transition-colors duration-200"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-5 py-2 rounded-lg text-sm font-medium text-stone-700 hover:bg-white/50 transition-all duration-200"
                                >
                                    Sign In
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-5 py-2 rounded-lg text-sm font-medium text-white bg-stone-700 hover:bg-stone-800 shadow-sm transition-colors duration-200"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
