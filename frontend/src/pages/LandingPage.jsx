import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    return (
        <div className="pt-16 pb-12">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center lg:pt-32">
                    <h1 className="mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-7xl">
                        Loyalty that actually
                        <span className="relative whitespace-nowrap text-slate-900">
                            <span className="relative"> pays back</span>
                        </span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
                        Join the premium rewards program that celebrates your engagement. Earn points, unlock exclusive tiers, and redeem real rewards.
                    </p>
                    <div className="mt-10 flex justify-center gap-x-6">
                        {localStorage.getItem('token') ? (
                            <Link
                                to="/dashboard"
                                className="group inline-flex items-center justify-center rounded-full py-3 px-8 text-sm font-semibold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 bg-slate-900 text-white hover:bg-slate-800 hover:text-slate-100 active:bg-slate-700 active:text-slate-200 focus-visible:outline-slate-900 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-slate-500/30"
                            >
                                Go to Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/register"
                                    className="group inline-flex items-center justify-center rounded-full py-3 px-8 text-sm font-bold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 bg-slate-900 text-white hover:bg-slate-800 active:bg-slate-700 focus-visible:outline-slate-900 transition-all duration-200 transform hover:scale-105 shadow-xl border-2 border-slate-900"
                                >
                                    Get Started for Free
                                </Link>
                                <Link
                                    to="/login"
                                    className="group inline-flex items-center justify-center rounded-full py-3 px-8 text-sm font-semibold focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 bg-white text-slate-900 hover:bg-slate-50 active:bg-slate-200 active:text-slate-600 focus-visible:outline-white border border-slate-200 transition-all duration-200"
                                >
                                    Sign In
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-20 sm:py-32">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-slate-600 uppercase tracking-wide">Rewards Ecosystem</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                            Everything you need to get rewarded
                        </p>
                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            We've built a system that recognizes your value. From simple daily logins to exclusive tier benefits, every action counts.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-3">
                            {/* Feature 1 */}
                            <div className="flex flex-col bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/50 shadow-sm hover:shadow-md transition-shadow">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-900">
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    Earn Points Easily
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">Earn points for every purchase, referral, and daily login. Watch your balance grow in real-time.</p>
                                </dd>
                            </div>
                            {/* Feature 2 */}
                            <div className="flex flex-col bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-white/50 shadow-sm hover:shadow-md transition-shadow">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-900">
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                        </svg>
                                    </div>
                                    Exclusive Tiers
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                                    <p className="flex-auto">Climb from Bronze to Gold. Unlock unified benefits, faster earning rates, and premium support.</p>
                                </dd>
                            </div>
                            {/* Feature 3 */}
                            <div className="flex flex-col bg-white/90 backdrop-blur-md rounded-2xl p-8 border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300">
                                <dt className="flex items-center gap-x-3 text-base font-bold leading-7 text-slate-900">
                                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-slate-900 shadow-sm">
                                        <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                    </div>
                                    Gamified Experience
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-700 font-medium">
                                    <p className="flex-auto">Track your daily streaks, check the leaderboard, and earn badges for your achievements.</p>
                                </dd>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-xl text-center">
                        <h2 className="text-lg font-semibold leading-8 tracking-tight text-slate-700 uppercase">Testimonials</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Loved by thousands</p>
                    </div>
                    <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-white/60 p-6 leading-6 shadow-lg hover:shadow-xl transition-all duration-300">
                                <blockquote className="text-slate-800 font-medium">
                                    <p>“The best loyalty program I've used. The rewards are actually useful and the gold tier perks are amazing.”</p>
                                </blockquote>
                                <figcaption className="mt-6 flex items-center gap-x-4">
                                    <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-600">JD</div>
                                    <div>
                                        <div className="font-bold text-slate-900">Jane Doe</div>
                                        <div className="text-sm text-slate-600">Gold Member</div>
                                    </div>
                                </figcaption>
                            </div>
                            <div className="rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 p-6 leading-6 shadow-sm hover:shadow-md transition-shadow">
                                <blockquote className="text-slate-900">
                                    <p>“I love the gamification aspects! Checking in daily has become a habit, and I just unlocked my first badge.”</p>
                                </blockquote>
                                <figcaption className="mt-6 flex items-center gap-x-4">
                                    <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">JS</div>
                                    <div>
                                        <div className="font-semibold">John Smith</div>
                                        <div className="text-sm text-slate-500">Silver Member</div>
                                    </div>
                                </figcaption>
                            </div>
                            <div className="rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 p-6 leading-6 shadow-sm hover:shadow-md transition-shadow">
                                <blockquote className="text-slate-900">
                                    <p>“Clean, fast, and remarkably rewarding. The premium design is just a cherry on top.”</p>
                                </blockquote>
                                <figcaption className="mt-6 flex items-center gap-x-4">
                                    <div className="h-10 w-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">AS</div>
                                    <div>
                                        <div className="font-semibold">Alice S.</div>
                                        <div className="text-sm text-slate-500">Platinum Member</div>
                                    </div>
                                </figcaption>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LandingPage;
