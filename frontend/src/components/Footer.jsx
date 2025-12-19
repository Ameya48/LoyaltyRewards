import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="w-full bg-[#D4C4B0] border-t border-stone-300 mt-auto py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center space-x-2 group">
                            <span className="text-xl font-bold text-stone-800">
                                Rewards<span className="text-stone-700">App</span>
                            </span>
                        </Link>
                        <p className="mt-4 text-sm text-stone-700">
                            The premium loyalty program rewarding you for every interaction.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-stone-900 tracking-wider uppercase">Product</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link to="/" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Dashboard</Link></li>
                            <li><Link to="/rewards" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Rewards</Link></li>
                            <li><a href="#" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Features</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-stone-900 tracking-wider uppercase">Company</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">About</a></li>
                            <li><a href="#" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Blog</a></li>
                            <li><a href="#" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Careers</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-stone-900 tracking-wider uppercase">Legal</h3>
                        <ul className="mt-4 space-y-2">
                            <li><a href="#" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Privacy</a></li>
                            <li><a href="#" className="text-sm text-stone-700 hover:text-stone-900 transition-colors">Terms</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-stone-400 pt-8 flex items-center justify-between">
                    <p className="text-sm text-stone-600">
                        &copy; {new Date().getFullYear()} RewardsApp Inc. All rights reserved.
                    </p>
                    <div className="flex space-x-4">
                        {/* Placeholder Social Icons */}
                        <div className="w-5 h-5 bg-stone-600 rounded-full opacity-50"></div>
                        <div className="w-5 h-5 bg-stone-600 rounded-full opacity-50"></div>
                        <div className="w-5 h-5 bg-stone-600 rounded-full opacity-50"></div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
