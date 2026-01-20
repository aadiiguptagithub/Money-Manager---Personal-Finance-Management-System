import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Tags, Receipt, Wallet as WalletIcon, X, Repeat, Target, Activity, Settings } from 'lucide-react';
import { useState } from 'react';

const Sidebar = () => {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/categories', icon: Tags, label: 'Categories' },
        { path: '/transactions', icon: Receipt, label: 'Transactions' },
        { path: '/budgets', icon: WalletIcon, label: 'Budgets' },
        { path: '/recurring-payments', icon: Repeat, label: 'Recurring Payments' },
        { path: '/goals', icon: Target, label: 'Financial Goals' },
        { path: '/audit-logs', icon: Activity, label: 'Audit Logs' },
        { path: '/profile', icon: Settings, label: 'Profile Settings' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <>
            {/* Mobile Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-20 left-4 z-40 p-2 rounded-lg bg-white/10 backdrop-blur-md border border-white/20"
            >
                <LayoutDashboard className="w-6 h-6 text-white" />
            </button>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 backdrop-blur-md bg-white/10 border-r border-white/20 transform transition-transform duration-300 z-40 ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    } lg:translate-x-0`}
            >
                {/* Close button for mobile */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="lg:hidden absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                    <X className="w-5 h-5 text-white" />
                </button>

                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive(item.path)
                                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                                    : 'text-gray-300 hover:bg-white/10'
                                }`}
                        >
                            <item.icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </nav>
            </aside>

            {/* Spacer for desktop */}
            <div className="hidden lg:block w-64" />
        </>
    );
};

export default Sidebar;
