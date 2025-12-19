import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const AuthForm = ({ type, onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        referralCode: '',
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            {/* Floating Form Container */}
            <div className="w-full max-w-md">
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/20">
                    {/* Title */}
                    <h2 className="text-3xl font-bold text-center text-slate-900 mb-8">
                        {type === 'login' ? 'Welcome Back' : 'Create Account'}
                    </h2>

                    {/* Form */}
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {type === 'register' && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all sm:text-sm"
                                    placeholder="John Doe"
                                />
                            </div>
                        )}

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                                Email address
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all sm:text-sm"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                                Password
                            </label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete={type === 'register' ? 'new-password' : 'current-password'}
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all sm:text-sm"
                                placeholder="••••••••"
                            />
                        </div>

                        {type === 'register' && (
                            <div>
                                <label htmlFor="referralCode" className="block text-sm font-medium text-slate-700 mb-1">
                                    Referral Code (Optional)
                                </label>
                                <input
                                    id="referralCode"
                                    name="referralCode"
                                    type="text"
                                    value={formData.referralCode}
                                    onChange={handleChange}
                                    className="appearance-none block w-full px-4 py-3 border border-slate-200 rounded-xl bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all sm:text-sm"
                                    placeholder="Enter code"
                                />
                            </div>
                        )}


                        <div className="pt-1">
                            <button
                                type="submit"
                                className="w-full flex justify-center py-3.5 px-4 border-2 border-slate-800 rounded-xl shadow-lg text-sm font-bold text-slate-900 bg-white hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-200"
                            >
                                {type === 'login' ? 'Sign in' : 'Create account'}
                            </button>
                        </div>
                    </form>

                    {/* Footer Link */}
                    <div className="mt-4 text-center">
                        <span className="text-sm text-slate-600">
                            {type === 'login' ? "Don't have an account? " : 'Already have an account? '}
                        </span>
                        <Link
                            to={type === 'login' ? '/register' : '/login'}
                            className="text-sm font-medium text-stone-800 hover:text-stone-900 underline transition-colors duration-200"
                        >
                            {type === 'login' ? 'Sign up' : 'Sign in'}
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthForm;
